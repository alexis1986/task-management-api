# DigitalOcean API Token
variable "do_token" {
  description = "DigitalOcean API Token"
  type        = string
  sensitive   = true
}

# SSH Key path (public key)
variable "ssh_key_path" {
  description = "Path to the SSH public key file"
  type        = string
  default     = "~/.ssh/id_rsa.pub"
}

# SSH Private Key path
variable "ssh_private_key_path" {
  description = "Path to the SSH private key file for provisioning"
  type        = string
  default     = "~/.ssh/id_rsa"
}

# Region for deployment
variable "region" {
  description = "DigitalOcean region for the deployment"
  type        = string
  default     = "nyc3"
  
  validation {
    condition = can(regex("^(nyc1|nyc3|ams2|ams3|sfo1|sfo2|sfo3|sgp1|lon1|fra1|tor1|blr1|syd1)$", var.region))
    error_message = "Region must be a valid DigitalOcean region."
  }
}

# Database URL
variable "database_url" {
  description = "PostgreSQL database connection URL"
  type        = string
  sensitive   = true
}

# Environment
variable "environment" {
  description = "Environment name (production, staging, development)"
  type        = string
  default     = "production"
  
  validation {
    condition     = can(regex("^(production|staging|development)$", var.environment))
    error_message = "Environment must be production, staging, or development."
  }
}

# Droplet size
variable "droplet_size" {
  description = "Size of the DigitalOcean droplet"
  type        = string
  default     = "s-1vcpu-1gb"
  
  validation {
    condition = can(regex("^(s-1vcpu-1gb|s-1vcpu-2gb|s-2vcpu-2gb|s-2vcpu-4gb|s-4vcpu-8gb)$", var.droplet_size))
    error_message = "Droplet size must be a valid DigitalOcean droplet size."
  }
}

# Project name
variable "project_name" {
  description = "Name of the project"
  type        = string
  default     = "task-management-api"
}

# Domain name (optional)
variable "domain_name" {
  description = "Domain name for the application (optional)"
  type        = string
  default     = null
}
