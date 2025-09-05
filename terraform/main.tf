# Configure the DigitalOcean Provider
terraform {
  required_version = ">= 1.0"
  required_providers {
    digitalocean = {
      source  = "digitalocean/digitalocean"
      version = "~> 2.0"
    }
  }
}

# Configure the DigitalOcean Provider
provider "digitalocean" {
  token = var.do_token
}

# Create SSH Key
resource "digitalocean_ssh_key" "task_api_key" {
  name       = "task-management-api-key"
  public_key = file(var.ssh_key_path)
}

# Create a Droplet
resource "digitalocean_droplet" "task_api_server" {
  image     = "ubuntu-22-04-x64"
  name      = "task-management-api-server"
  region    = var.region
  size      = "s-1vcpu-1gb"
  ssh_keys  = [digitalocean_ssh_key.task_api_key.fingerprint]
  
  user_data = <<-EOF
              #!/bin/bash
              apt-get update
              apt-get install -y apt-transport-https ca-certificates curl software-properties-common
              
              # Install Docker
              curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo apt-key add -
              add-apt-repository "deb [arch=amd64] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable"
              apt-get update
              apt-get install -y docker-ce docker-ce-cli containerd.io
              
              # Install Docker Compose
              curl -L "https://github.com/docker/compose/releases/download/v2.21.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
              chmod +x /usr/local/bin/docker-compose
              
              # Add ubuntu user to docker group
              usermod -aG docker ubuntu
              
              # Enable and start Docker
              systemctl enable docker
              systemctl start docker
              
              # Create app directory
              mkdir -p /app
              chown ubuntu:ubuntu /app
              
              # Create logs directory
              mkdir -p /app/logs
              chown ubuntu:ubuntu /app/logs
              EOF

  tags = ["task-management-api", "production"]

  # Connection for provisioning
  connection {
    host        = self.ipv4_address
    user        = "ubuntu"
    type        = "ssh"
    private_key = file(var.ssh_private_key_path)
    timeout     = "2m"
  }

  # Copy project files to the server
  provisioner "file" {
    source      = "../"
    destination = "/tmp/task-management-api"
  }

  # Deploy the application
  provisioner "remote-exec" {
    inline = [
      "sudo mv /tmp/task-management-api /app/",
      "sudo chown -R ubuntu:ubuntu /app/task-management-api",
      "cd /app/task-management-api",
      
      # Wait for Docker to be fully ready
      "sleep 30",
      
      # Create production environment file
      "echo 'NODE_ENV=production' > .env",
      "echo 'PORT=3000' >> .env",
      "echo 'DATABASE_URL=${var.database_url}' >> .env",
      
      # Build and start the application
      "sudo docker-compose -f docker-compose.prod.yml build",
      "sudo docker-compose -f docker-compose.prod.yml up -d",
      
      # Set up log rotation
      "sudo apt-get install -y logrotate",
      "echo '/app/logs/*.log { daily missingok rotate 52 compress delaycompress notifempty create 644 ubuntu ubuntu }' | sudo tee /etc/logrotate.d/task-api",
    ]
  }
}

# Create a Floating IP and assign it to the Droplet
resource "digitalocean_floating_ip" "task_api_ip" {
  droplet = digitalocean_droplet.task_api_server.id
  region  = digitalocean_droplet.task_api_server.region
}

# Create a Firewall
resource "digitalocean_firewall" "task_api_firewall" {
  name = "task-management-api-firewall"

  droplet_ids = [digitalocean_droplet.task_api_server.id]

  # HTTP
  inbound_rule {
    protocol         = "tcp"
    port_range       = "80"
    source_addresses = ["0.0.0.0/0", "::/0"]
  }

  # HTTPS
  inbound_rule {
    protocol         = "tcp"
    port_range       = "443"
    source_addresses = ["0.0.0.0/0", "::/0"]
  }

  # SSH
  inbound_rule {
    protocol         = "tcp"
    port_range       = "22"
    source_addresses = ["0.0.0.0/0", "::/0"]
  }

  # Allow all outbound traffic
  outbound_rule {
    protocol              = "tcp"
    port_range            = "1-65535"
    destination_addresses = ["0.0.0.0/0", "::/0"]
  }

  outbound_rule {
    protocol              = "udp"
    port_range            = "1-65535"
    destination_addresses = ["0.0.0.0/0", "::/0"]
  }

  outbound_rule {
    protocol              = "icmp"
    destination_addresses = ["0.0.0.0/0", "::/0"]
  }
}

# Create a project for better organization
resource "digitalocean_project" "task_api_project" {
  name        = "Task Management API"
  description = "Production deployment for Task Management API with NestJS and PostgreSQL"
  purpose     = "Web Application"
  environment = "Production"

  resources = [
    digitalocean_droplet.task_api_server.urn,
    digitalocean_floating_ip.task_api_ip.urn
  ]
}
