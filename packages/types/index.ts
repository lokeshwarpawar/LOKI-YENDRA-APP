export interface Client {
  client_id: number;
  client_name: string;
  client_type: 'Government' | 'Private' | 'Public';
  contact_name: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  address: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface Site {
  site_id: number;
  client_id: number;
  site_name: string;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  created_at: Date;
  updated_at: Date;
}

export interface Device {
  device_id: number;
  site_id: number;
  device_name: string;
  device_type: string | null;
  brand: string | null;
  model_number: string | null;
  ip_address: string | null;
  mac_address: string | null;
  status: 'Online' | 'Offline' | 'Maintenance';
  last_seen: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface Invoice {
  invoice_id: number;
  client_id: number;
  site_id: number | null;
  amount: number;
  currency: string;
  status: 'Unpaid' | 'Paid' | 'Overdue' | 'Cancelled';
  due_date: Date | null;
  description: string | null;
  invoice_date: Date;
  created_at: Date;
  updated_at: Date;
}

export interface ServiceTicket {
  ticket_id: number;
  site_id: number;
  device_id: number | null;
  title: string;
  description: string | null;
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  assigned_technician: string | null;
  created_at: Date;
  resolved_at: Date | null;
  updated_at: Date;
}
