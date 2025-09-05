# ACS Infrastructure Agent 🏗️

## Enterprise Infrastructure Automation Platform

The ACS Infrastructure Agent is a powerful natural language interface for managing enterprise infrastructure. It provides seamless automation for VMware vSphere, Cisco Nexus switches, Palo Alto firewalls, and enterprise storage systems.

## 🚀 Features

### VMware vSphere Integration
- **VM Provisioning**: Create VMs with custom specs through natural language
- **Power Management**: Start/stop/restart VMs
- **Resource Allocation**: Dynamically adjust CPU, memory, and storage
- **Snapshot Management**: Create and manage VM snapshots
- **Template Deployment**: Deploy from existing templates

### Cisco Nexus Network Automation
- **VLAN Management**: Create, modify, delete VLANs
- **Port Configuration**: Configure trunk/access ports
- **Interface Management**: Enable/disable interfaces
- **VLAN Assignment**: Assign VLANs to ports
- **Bulk Operations**: Configure multiple switches simultaneously

### Palo Alto Firewall Management
- **Security Rules**: Create and manage security policies
- **NAT Rules**: Configure NAT policies
- **Object Management**: Create address/service objects
- **Zone Configuration**: Manage security zones
- **Commit Operations**: Safe commit with validation

### Enterprise Storage
- **LUN Provisioning**: Create storage LUNs
- **Volume Management**: Manage storage volumes
- **Snapshot Scheduling**: Automated backup scheduling
- **Performance Monitoring**: Track IOPS and latency

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/austenconsultants/agent-acs-infrastructure.git
cd agent-acs-infrastructure

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your credentials

# Start the agent
npm start
```

## ⚙️ Configuration

### Environment Variables
```env
# Server Configuration
PORT=3004
NODE_ENV=production

# VMware vCenter
VCENTER_HOST=vcenter.example.com
VCENTER_USER=administrator@vsphere.local
VCENTER_PASS=your_password

# Cisco Nexus
NEXUS_HOSTS=nexus1.example.com,nexus2.example.com
NEXUS_USER=admin
NEXUS_PASS=your_password

# Palo Alto
PALO_HOST=firewall.example.com
PALO_API_KEY=your_api_key

# Database
DB_HOST=10.152.0.76
DB_PORT=5432
DB_NAME=acs_infrastructure_db
DB_USER=acs_admin
DB_PASS=your_password
```

## 🗣️ Natural Language Examples

### VMware Operations
- "Create a VM with 8GB RAM and 4 CPUs"
- "Deploy a Windows Server 2022 VM from template"
- "Take a snapshot of web-server-01"
- "Increase memory on app-server-02 to 16GB"

### Network Configuration
- "Create VLAN 100 for production on all core switches"
- "Configure port gi1/0/24 as trunk on nexus-access-01"
- "Add VLAN 200 to the trunk port"
- "Show all VLANs on nexus-core-01"

### Firewall Rules
- "Create a rule to allow HTTPS from internet to web server"
- "Block all traffic from 192.168.1.0/24 to database zone"
- "Create NAT rule for public IP to internal server"
- "Show all rules in the DMZ zone"

## 🔌 API Endpoints

### Health Check
```http
GET /api/health
```

### Execute Command
```http
POST /api/execute
Content-Type: application/json

{
  "command": "create vm with 8gb ram",
  "context": {
    "user": "admin",
    "project": "production"
  }
}
```

### Status Check
```http
GET /api/status/:taskId
```

## 🏗️ Architecture

```
┌─────────────────┐
│   Natural       │
│   Language      │
│   Interface     │
└────────┬────────┘
         │
┌────────▼────────┐
│   Intent        │
│   Parser        │
└────────┬────────┘
         │
┌────────▼────────┐
│   Orchestrator  │
└────┬───┬───┬────┘
     │   │   │
┌────▼┐ ┌▼──┐ ┌▼────┐
│VMware│ │Nexus│ │Palo │
└──────┘ └────┘ └─────┘
```

## 📊 Database Schema

The agent maintains state in PostgreSQL:

### Tables
- `infrastructure_tasks`: Task execution history
- `vm_inventory`: Virtual machine tracking
- `network_config`: Network configuration state
- `firewall_rules`: Security rule inventory
- `audit_log`: Complete audit trail

## 🚨 Production Deployment

### Using PM2
```bash
# Install PM2 globally
npm install -g pm2

# Start with PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### Docker Deployment
```bash
# Build image
docker build -t acs-infrastructure:latest .

# Run container
docker run -d \
  --name acs-infrastructure \
  -p 3004:3004 \
  --env-file .env \
  acs-infrastructure:latest
```

## 🔒 Security

- **Authentication**: JWT-based API authentication
- **Encryption**: TLS 1.3 for all external communications
- **Audit Logging**: Complete audit trail of all operations
- **RBAC**: Role-based access control
- **Secrets Management**: Integration with HashiCorp Vault

## 📈 Monitoring

### Metrics Exposed
- Operation success/failure rates
- Response times
- Resource utilization
- Error rates by type

### Integration
- Prometheus metrics at `/metrics`
- Health endpoint at `/api/health`
- Ready endpoint at `/api/ready`

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run integration tests
npm run test:integration

# Run with coverage
npm run test:coverage
```

## 🐛 Troubleshooting

### Common Issues

#### Agent Won't Start
```bash
# Check logs
pm2 logs agent-acs-infrastructure

# Verify database connection
psql -h 10.152.0.76 -U acs_admin -d acs_infrastructure_db

# Check port availability
lsof -i :3004
```

#### VMware Connection Failed
- Verify vCenter credentials
- Check network connectivity
- Ensure proper certificates

#### Nexus Authentication Issues
- Verify SSH is enabled on switches
- Check user permissions
- Test manual SSH connection

## 📝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is proprietary to AUSTENTEL.

## 🤝 Support

For support, email acs-support@austentel.com or open an issue in GitHub.

## 🏆 Acknowledgments

Built with ❤️ by the AUSTENTEL ACS Team

---
*Version: 1.0.0*
*Last Updated: $(date)*
