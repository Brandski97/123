-- Create customers table
CREATE TABLE IF NOT EXISTS customers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(50),
  company_name VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create equipment table
CREATE TABLE IF NOT EXISTS equipment (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  model VARCHAR(255),
  serial_number VARCHAR(255),
  location VARCHAR(255),
  maintenance_interval_days INTEGER DEFAULT 90,
  last_maintenance_date DATE,
  next_maintenance_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create service_events table
CREATE TABLE IF NOT EXISTS service_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  equipment_id UUID REFERENCES equipment(id) ON DELETE CASCADE,
  service_type VARCHAR(100),
  technician VARCHAR(255),
  notes TEXT,
  parts_used TEXT,
  labor_cost DECIMAL(10,2),
  parts_cost DECIMAL(10,2),
  service_date DATE NOT NULL,
  service_time TIME,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create maintenance_reminders table
CREATE TABLE IF NOT EXISTS maintenance_reminders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  equipment_id UUID REFERENCES equipment(id) ON DELETE CASCADE,
  reminder_date DATE NOT NULL,
  is_sent BOOLEAN DEFAULT FALSE,
  is_overdue BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_customers_user_id ON customers(user_id);
CREATE INDEX IF NOT EXISTS idx_equipment_user_id ON equipment(user_id);
CREATE INDEX IF NOT EXISTS idx_equipment_customer_id ON equipment(customer_id);
CREATE INDEX IF NOT EXISTS idx_service_events_user_id ON service_events(user_id);
CREATE INDEX IF NOT EXISTS idx_service_events_equipment_id ON service_events(equipment_id);
CREATE INDEX IF NOT EXISTS idx_maintenance_reminders_user_id ON maintenance_reminders(user_id);
CREATE INDEX IF NOT EXISTS idx_maintenance_reminders_equipment_id ON maintenance_reminders(equipment_id);

-- Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE customers;
ALTER PUBLICATION supabase_realtime ADD TABLE equipment;
ALTER PUBLICATION supabase_realtime ADD TABLE service_events;
ALTER PUBLICATION supabase_realtime ADD TABLE maintenance_reminders;

-- Function to update next_maintenance_date when maintenance_interval_days or last_maintenance_date changes
CREATE OR REPLACE FUNCTION update_next_maintenance_date()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.last_maintenance_date IS NOT NULL AND NEW.maintenance_interval_days IS NOT NULL THEN
    NEW.next_maintenance_date := NEW.last_maintenance_date + INTERVAL '1 day' * NEW.maintenance_interval_days;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for equipment table
DROP TRIGGER IF EXISTS trigger_update_next_maintenance_date ON equipment;
CREATE TRIGGER trigger_update_next_maintenance_date
  BEFORE INSERT OR UPDATE ON equipment
  FOR EACH ROW
  EXECUTE FUNCTION update_next_maintenance_date();

-- Function to create maintenance reminders
CREATE OR REPLACE FUNCTION create_maintenance_reminder()
RETURNS TRIGGER AS $$
BEGIN
  -- Delete existing reminders for this equipment
  DELETE FROM maintenance_reminders WHERE equipment_id = NEW.id;
  
  -- Create new reminder if next_maintenance_date is set
  IF NEW.next_maintenance_date IS NOT NULL THEN
    INSERT INTO maintenance_reminders (user_id, equipment_id, reminder_date, is_overdue)
    VALUES (
      NEW.user_id, 
      NEW.id, 
      NEW.next_maintenance_date,
      NEW.next_maintenance_date < CURRENT_DATE
    );
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for maintenance reminders
DROP TRIGGER IF EXISTS trigger_create_maintenance_reminder ON equipment;
CREATE TRIGGER trigger_create_maintenance_reminder
  AFTER INSERT OR UPDATE ON equipment
  FOR EACH ROW
  EXECUTE FUNCTION create_maintenance_reminder();