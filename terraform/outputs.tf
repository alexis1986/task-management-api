# Output the Droplet's public IP address
output "droplet_ip" {
  description = "The public IP address of the Task Management API server"
  value       = digitalocean_droplet.task_api_server.ipv4_address
}

# Output the Floating IP address
output "floating_ip" {
  description = "The floating IP address assigned to the server"
  value       = digitalocean_floating_ip.task_api_ip.ip_address
}

# Output the Droplet's ID
output "droplet_id" {
  description = "The ID of the created droplet"
  value       = digitalocean_droplet.task_api_server.id
}

# Output the SSH connection command
output "ssh_connection" {
  description = "SSH connection command to access the server"
  value       = "ssh ubuntu@${digitalocean_floating_ip.task_api_ip.ip_address}"
}

# Output the API URL
output "api_url" {
  description = "The URL where the Task Management API is accessible"
  value       = "http://${digitalocean_floating_ip.task_api_ip.ip_address}/api"
}

# Output the health check URL
output "health_check_url" {
  description = "URL to check the API health status"
  value       = "http://${digitalocean_floating_ip.task_api_ip.ip_address}/api/tasks/stats"
}

# Output project information
output "project_info" {
  description = "Project information and resource details"
  value = {
    project_name  = digitalocean_project.task_api_project.name
    environment   = var.environment
    region        = var.region
    droplet_size  = var.droplet_size
    created_at    = digitalocean_droplet.task_api_server.created_at
  }
}

# Output deployment instructions
output "deployment_info" {
  description = "Deployment and access information"
  value = <<-EOT
    🚀 Task Management API Deployment Complete!
    
    📋 Server Details:
    - Droplet IP: ${digitalocean_droplet.task_api_server.ipv4_address}
    - Floating IP: ${digitalocean_floating_ip.task_api_ip.ip_address}
    - Region: ${var.region}
    - Size: ${var.droplet_size}
    
    🌐 Access URLs:
    - API Base: http://${digitalocean_floating_ip.task_api_ip.ip_address}/api
    - Health Check: http://${digitalocean_floating_ip.task_api_ip.ip_address}/api/tasks/stats
    - Task Endpoints: http://${digitalocean_floating_ip.task_api_ip.ip_address}/api/tasks
    
    🔐 SSH Access:
    ssh ubuntu@${digitalocean_floating_ip.task_api_ip.ip_address}
    
    📊 Monitor Application:
    sudo docker ps
    sudo docker logs task-management-api
    
    🔄 Update Application:
    cd /app/task-management-api
    sudo docker-compose -f docker-compose.prod.yml pull
    sudo docker-compose -f docker-compose.prod.yml up -d
  EOT
}
