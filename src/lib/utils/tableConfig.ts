
// src/lib/utils/tableConfig.ts

export const columnMap: Record<string, { key: string; label: string }[]> = {
  'hy-veh': [
    { key: 'unit', label: 'Unit' },
    { key: 'ba_no', label: 'BA No' },
    { key: 'model', label: 'Model' },
    { key: 'in_date', label: 'In Date' },
    { key: 'out_date', label: 'Out Date' },
    { key: 'fault', label: 'Fault' },
    { key: 'spare_parts', label: 'Spare Parts' },
  ],
  'lt-veh': [
    { key: 'unit', label: 'Unit' },
    { key: 'ba_no', label: 'BA No' },
    { key: 'model', label: 'Model' },
    { key: 'in_date', label: 'In Date' },
    { key: 'out_date', label: 'Out Date' },
    { key: 'fault', label: 'Fault' },
    { key: 'spare_parts', label: 'Spare Parts' },
  ],
  'fci': [
    { key: 'unit', label: 'Unit' },
    { key: 'ba_no', label: 'BA No' },
    { key: 'model', label: 'Model' },
    { key: 'in_date', label: 'In Date' },
    { key: 'out_date', label: 'Out Date' },
    { key: 'fault', label: 'Fault' },
    { key: 'spare_parts', label: 'Spare Parts' },
  ],
  'wpn': [
    { key: 'model', label: 'Model' },
    { key: 'out_date', label: 'Out Date' },
    { key: 'spare_parts', label: 'Spare Parts' },
    { key: 'unit', label: 'Unit' },
    { key: 'ba_no', label: 'BA No' },
    { key: 'in_date', label: 'In Date' },
    { key: 'fault', label: 'Fault' },
  ],
  'others': [
    { key: 'unit', label: 'Unit' },
    { key: 'ba_no', label: 'BA No' },
    { key: 'model', label: 'Model' },
    { key: 'in_date', label: 'In Date' },
    { key: 'out_date', label: 'Out Date' },
    { key: 'fault', label: 'Fault' },
    { key: 'spare_parts', label: 'Spare Parts' },
  ],
};
