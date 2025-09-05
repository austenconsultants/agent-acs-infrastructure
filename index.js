const express = require('express');
const { Pool } = require('pg');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(express.json());

// Database connection
const pool = new Pool({
  host: '10.152.0.76',
  database: 'acs_infrastructure_db',
  user: 'acs_infra_user',
  password: 'infra123',
  port: 5432
});

// Agent info endpoint
app.get('/info', (req, res) => {
  res.json({
    name: 'ACS-Infrastructure',
    version: '1.0.0',
    capabilities: {
      vmware: ['create_vm', 'clone_vm', 'modify_vm', 'delete_vm'],
      networking: ['create_vlan', 'configure_trunk', 'setup_vpc'],
      firewall: ['create_rule', 'modify_rule', 'configure_nat'],
      storage: ['provision_lun', 'create_datastore']
    },
    status: 'active'
  });
});

// Process infrastructure requests
app.post('/execute', async (req, res) => {
  const { action, platform, parameters } = req.body;
  
  try {
    // Log the request
    await pool.query(
      'INSERT INTO automation_tasks (task_type, task_data, status) VALUES ($1, $2, $3) RETURNING id',
      [`${platform}_${action}`, parameters, 'processing']
    );

    // Route to appropriate handler
    let result;
    switch(platform) {
      case 'vmware':
        result = await handleVMwareAction(action, parameters);
        break;
      case 'nexus':
        result = await handleNexusAction(action, parameters);
        break;
      case 'palo':
        result = await handlePaloAction(action, parameters);
        break;
      default:
        throw new Error(`Unknown platform: ${platform}`);
    }

    res.json({ success: true, result });
  } catch (error) {
    console.error('Infrastructure action failed:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// VMware handler
async function handleVMwareAction(action, params) {
  switch(action) {
    case 'create_vm':
      // VM creation logic
      await pool.query(
        `INSERT INTO vm_instances (vm_name, cpu_cores, memory_gb, disk_gb, os_type, power_state) 
         VALUES ($1, $2, $3, $4, $5, 'poweredOff')`,
        [params.name, params.cpu, params.memory, params.disk, params.os]
      );
      return { message: `VM ${params.name} created successfully` };
    
    case 'list_vms':
      const vms = await pool.query('SELECT * FROM vm_instances');
      return vms.rows;
      
    default:
      throw new Error(`Unknown VMware action: ${action}`);
  }
}

// Nexus handler
async function handleNexusAction(action, params) {
  switch(action) {
    case 'create_vlan':
      await pool.query(
        `INSERT INTO network_segments (segment_name, vlan_id, subnet, gateway, nexus_switch) 
         VALUES ($1, $2, $3, $4, $5)`,
        [params.name, params.vlan_id, params.subnet, params.gateway, params.switch]
      );
      return { message: `VLAN ${params.vlan_id} created on ${params.switch}` };
      
    default:
      throw new Error(`Unknown Nexus action: ${action}`);
  }
}

// Palo Alto handler
async function handlePaloAction(action, params) {
  switch(action) {
    case 'create_rule':
      await pool.query(
        `INSERT INTO firewall_rules 
         (rule_name, source_zone, destination_zone, source_address, destination_address, service, action, palo_device) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [params.name, params.src_zone, params.dst_zone, params.src_addr, params.dst_addr, 
         params.service, params.action, params.device]
      );
      return { message: `Firewall rule ${params.name} created` };
      
    default:
      throw new Error(`Unknown Palo action: ${action}`);
  }
}

// Chat interface for natural language processing
app.post('/chat', async (req, res) => {
  const { message, context } = req.body;
  
  try {
    // Parse intent from message
    const intent = parseInfraIntent(message);
    
    // Execute appropriate action
    const result = await app.locals.executeAction(intent);
    
    res.json({
      response: formatInfraResponse(result),
      action_taken: intent
    });
  } catch (error) {
    res.json({
      response: `I encountered an error: ${error.message}. How else can I help with infrastructure?`,
      error: true
    });
  }
});

function parseInfraIntent(message) {
  const lower = message.toLowerCase();
  
  if (lower.includes('create') && lower.includes('vm')) {
    return { action: 'create_vm', platform: 'vmware' };
  } else if (lower.includes('vlan')) {
    return { action: 'create_vlan', platform: 'nexus' };
  } else if (lower.includes('firewall') || lower.includes('rule')) {
    return { action: 'create_rule', platform: 'palo' };
  }
  
  return { action: 'unknown', platform: 'unknown' };
}

function formatInfraResponse(result) {
  return `Infrastructure task completed: ${JSON.stringify(result)}`;
}

const PORT = process.env.PORT || 3004;
app.listen(PORT, () => {
  console.log(`ACS Infrastructure Agent running on port ${PORT}`);
  console.log('Connected to database:', pool.options.database);
});
