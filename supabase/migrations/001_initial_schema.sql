CREATE EXTENSION IF NOT EXISTS "pg_trgm";

CREATE TYPE order_status AS ENUM (
  'solicitado',
  'recebido',
  'disponivel',
  'entregue',
  'cancelado'
);

CREATE TYPE event_type AS ENUM (
  'created',
  'imported',
  'received',
  'stored',
  'available',
  'delivered',
  'cancelled'
);

CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_name TEXT NOT NULL,
  re_number TEXT NOT NULL,
  order_number TEXT NOT NULL UNIQUE,
  order_date DATE NOT NULL DEFAULT CURRENT_DATE,
  status order_status NOT NULL DEFAULT 'solicitado',
  locker_number INTEGER CHECK (locker_number >= 1 AND locker_number <= 370),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE order_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  event_type event_type NOT NULL,
  event_timestamp TIMESTAMPTZ NOT NULL DEFAULT now(),
  observation TEXT,
  created_by TEXT NOT NULL DEFAULT 'recepcao'
);

CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_employee_name ON orders USING gin(employee_name gin_trgm_ops);
CREATE INDEX idx_orders_re_number ON orders(re_number);
CREATE INDEX idx_orders_locker_number ON orders(locker_number) WHERE locker_number IS NOT NULL;
CREATE INDEX idx_orders_order_number ON orders(order_number);
CREATE INDEX idx_order_events_order_id ON order_events(order_id);
CREATE INDEX idx_order_events_timestamp ON order_events(event_timestamp DESC);

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

CREATE OR REPLACE FUNCTION create_order_event()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO order_events (order_id, event_type, observation)
    VALUES (NEW.id, 'created', 'Pedido criado no sistema');
    RETURN NEW;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_orders_after_insert
  AFTER INSERT ON orders
  FOR EACH ROW
  EXECUTE FUNCTION create_order_event();

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all for anonymous" ON orders FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all for anonymous" ON order_events FOR ALL USING (true) WITH CHECK (true);
