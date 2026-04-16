import { useState, useEffect } from 'react';
import { Plus, Save, Check, Trash2, ChevronUp, ChevronDown, GripVertical, Loader2 } from 'lucide-react';
import { useAuth } from '@/react-app/hooks/useAuth';
import {
  getVenueFormFields,
  setVenueFormFields,
  type FormFieldConfig,
  type FieldType,
} from '@/react-app/lib/promoterCardLocal';

const FIELD_TYPES: { value: FieldType; label: string }[] = [
  { value: 'text', label: 'Text Input' },
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone Number' },
  { value: 'textarea', label: 'Long Text' },
  { value: 'date', label: 'Date' },
  { value: 'dropdown', label: 'Dropdown' },
  { value: 'radio', label: 'Multiple Choice' },
  { value: 'checkbox', label: 'Checkbox' },
];

const FIELD_TYPE_COLORS: Record<FieldType, string> = {
  text: 'bg-blue-100 text-blue-700',
  email: 'bg-violet-100 text-violet-700',
  phone: 'bg-emerald-100 text-emerald-700',
  textarea: 'bg-amber-100 text-amber-700',
  date: 'bg-pink-100 text-pink-700',
  dropdown: 'bg-cyan-100 text-cyan-700',
  radio: 'bg-orange-100 text-orange-700',
  checkbox: 'bg-teal-100 text-teal-700',
};

function generateId() {
  return `ff_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function generateKey(label: string): string {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'field';
}

interface FieldCardProps {
  field: FormFieldConfig;
  index: number;
  total: number;
  isSystem: boolean;
  onChange: (updates: Partial<FormFieldConfig>) => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}

function FieldCard({ field, index, total, isSystem, onChange, onDelete, onMoveUp, onMoveDown }: FieldCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [newOption, setNewOption] = useState('');
  const needsOptions = field.field_type === 'dropdown' || field.field_type === 'radio';

  return (
    <div className={`rounded-xl border transition-all ${field.is_active ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-50 border-slate-100 opacity-60'}`}>
      {/* Header row */}
      <div className="flex items-center gap-3 p-4">
        <GripVertical className="w-4 h-4 text-slate-300 flex-shrink-0" />
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${FIELD_TYPE_COLORS[field.field_type]}`}>
            {FIELD_TYPES.find(t => t.value === field.field_type)?.label}
          </span>
          <span className={`font-medium truncate ${field.is_active ? 'text-slate-800' : 'text-slate-400'}`}>
            {field.label || 'Untitled field'}
          </span>
          {field.is_required && (
            <span className="text-xs text-red-500 font-medium flex-shrink-0">Required</span>
          )}
          {isSystem && (
            <span className="text-xs text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded flex-shrink-0">system</span>
          )}
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          <button onClick={onMoveUp} disabled={index === 0} className="p-1 text-slate-400 hover:text-slate-600 disabled:opacity-30">
            <ChevronUp className="w-4 h-4" />
          </button>
          <button onClick={onMoveDown} disabled={index === total - 1} className="p-1 text-slate-400 hover:text-slate-600 disabled:opacity-30">
            <ChevronDown className="w-4 h-4" />
          </button>
          <button
            onClick={() => onChange({ is_active: !field.is_active })}
            className={`w-10 h-6 rounded-full relative transition-colors ${field.is_active ? 'bg-orange-500' : 'bg-slate-200'}`}
          >
            <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${field.is_active ? 'left-5' : 'left-1'}`} />
          </button>
          <button onClick={() => setExpanded(!expanded)} className="p-1 text-slate-400 hover:text-slate-600">
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Expanded editor */}
      {expanded && (
        <div className="px-4 pb-4 space-y-3 border-t border-slate-100 pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Field Label</label>
              <input
                type="text"
                value={field.label}
                onChange={e => onChange({ label: e.target.value })}
                placeholder="e.g. Full Name"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Field Type</label>
              <select
                value={field.field_type}
                onChange={e => onChange({ field_type: e.target.value as FieldType })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {FIELD_TYPES.map(t => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>
          </div>

          {field.field_type !== 'checkbox' && field.field_type !== 'date' && (
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Placeholder Text</label>
              <input
                type="text"
                value={field.placeholder}
                onChange={e => onChange({ placeholder: e.target.value })}
                placeholder="e.g. Enter your name..."
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          )}

          {/* Options for dropdown / radio */}
          {needsOptions && (
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-2">Options</label>
              <div className="space-y-1.5 mb-2">
                {field.options.map((opt, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={opt}
                      onChange={e => {
                        const opts = [...field.options];
                        opts[i] = e.target.value;
                        onChange({ options: opts });
                      }}
                      className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    <button onClick={() => onChange({ options: field.options.filter((_, j) => j !== i) })} className="text-red-400 hover:text-red-600">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newOption}
                  onChange={e => setNewOption(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' && newOption.trim()) {
                      onChange({ options: [...field.options, newOption.trim()] });
                      setNewOption('');
                    }
                  }}
                  placeholder="Add option..."
                  className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <button
                  onClick={() => {
                    if (newOption.trim()) {
                      onChange({ options: [...field.options, newOption.trim()] });
                      setNewOption('');
                    }
                  }}
                  className="px-3 py-1.5 bg-orange-500 text-white rounded-lg text-sm font-medium"
                >
                  Add
                </button>
              </div>
            </div>
          )}

          {/* Required toggle */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-700">Required field</p>
              <p className="text-xs text-slate-400">Customer must fill this before claiming prize</p>
            </div>
            <button
              onClick={() => onChange({ is_required: !field.is_required })}
              className={`w-10 h-6 rounded-full relative transition-colors ${field.is_required ? 'bg-orange-500' : 'bg-slate-200'}`}
            >
              <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${field.is_required ? 'left-5' : 'left-1'}`} />
            </button>
          </div>

          {/* Delete button (not for system fields) */}
          {!isSystem && (
            <button
              onClick={onDelete}
              className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Remove field
            </button>
          )}
        </div>
      )}
    </div>
  );
}

const SYSTEM_KEYS = new Set(['name', 'email']);

export default function FormBuilderPage() {
  const { venue } = useAuth();
  const [fields, setFields] = useState<FormFieldConfig[]>([]);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    if (!venue) return;
    setFields(getVenueFormFields(venue.id));
  }, [venue]);

  const updateField = (id: string, updates: Partial<FormFieldConfig>) => {
    setFields(prev => prev.map(f => f.id === id ? { ...f, ...updates } : f));
  };

  const deleteField = (id: string) => {
    setFields(prev => prev.filter(f => f.id !== id));
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const next = [...fields];
    [next[index - 1], next[index]] = [next[index], next[index - 1]];
    next.forEach((f, i) => (f.sort_order = i));
    setFields(next);
  };

  const moveDown = (index: number) => {
    if (index === fields.length - 1) return;
    const next = [...fields];
    [next[index], next[index + 1]] = [next[index + 1], next[index]];
    next.forEach((f, i) => (f.sort_order = i));
    setFields(next);
  };

  const addField = () => {
    const usedKeys = new Set(fields.map(f => f.field_key));
    let keyIndex = fields.length + 1;
    let nextKey = `field_${keyIndex}`;
    while (usedKeys.has(nextKey)) {
      keyIndex += 1;
      nextKey = `field_${keyIndex}`;
    }
    const newField: FormFieldConfig = {
      id: generateId(),
      label: 'New Field',
      field_key: nextKey,
      field_type: 'text',
      placeholder: '',
      is_required: false,
      is_active: true,
      sort_order: fields.length,
      options: [],
    };
    setFields(prev => [...prev, newField]);
  };

  const handleSave = () => {
    if (!venue || saving) return;
    setSaving(true);
    setSaveError(null);
    try {
      // Auto-generate field keys from labels and keep them unique
      const seen = new Set<string>();
      const withKeys = fields.map((f, index) => {
        let base = (f.field_key || generateKey(f.label) || `field_${index + 1}`).toLowerCase();
        let key = base;
        let suffix = 2;
        while (seen.has(key)) {
          key = `${base}_${suffix}`;
          suffix += 1;
        }
        seen.add(key);
        return {
          ...f,
          field_key: key,
        };
      });
      setVenueFormFields(venue.id, withKeys);
      setFields(withKeys);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error("Save failed:", err);
      setSaveError("Could not save form fields. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const activeCount = fields.filter(f => f.is_active).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/50">
      <div className="p-6 md:p-8 max-w-3xl mx-auto space-y-6">

        {/* Header */}
        {saveError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {saveError}
          </div>
        )}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-800">Form Builder</h1>
            <p className="text-slate-500 mt-1">Choose what information customers provide to claim their prize</p>
          </div>
          <button
            onClick={handleSave}
            disabled={saving}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all shadow-lg ${
              saved
                ? 'bg-emerald-500 text-white'
                : 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-orange-500/25 hover:opacity-90'
            }`}
          >
            {saved ? <Check className="w-4 h-4" /> : saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {saved ? 'Saved!' : saving ? 'Saving…' : 'Save Form'}
          </button>
        </div>

        {/* Stats bar */}
        <div className="flex items-center gap-4 bg-white rounded-xl border border-slate-100 shadow-sm px-5 py-3">
          <div className="text-center">
            <p className="text-lg font-bold text-slate-800">{fields.length}</p>
            <p className="text-xs text-slate-400">Total fields</p>
          </div>
          <div className="w-px h-8 bg-slate-100" />
          <div className="text-center">
            <p className="text-lg font-bold text-orange-500">{activeCount}</p>
            <p className="text-xs text-slate-400">Active</p>
          </div>
          <div className="w-px h-8 bg-slate-100" />
          <div className="text-center">
            <p className="text-lg font-bold text-red-500">{fields.filter(f => f.is_active && f.is_required).length}</p>
            <p className="text-xs text-slate-400">Required</p>
          </div>
          <p className="ml-auto text-xs text-slate-400">Promoter dropdown is always required and added automatically</p>
        </div>

        {/* Field list */}
        <div className="space-y-3">
          {fields.map((field, index) => (
            <FieldCard
              key={field.id}
              field={field}
              index={index}
              total={fields.length}
              isSystem={SYSTEM_KEYS.has(field.field_key)}
              onChange={updates => updateField(field.id, updates)}
              onDelete={() => deleteField(field.id)}
              onMoveUp={() => moveUp(index)}
              onMoveDown={() => moveDown(index)}
            />
          ))}
        </div>

        {/* Add field button */}
        <button
          onClick={addField}
          className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 hover:border-orange-300 hover:text-orange-500 transition-colors font-medium"
        >
          <Plus className="w-4 h-4" />
          Add New Field
        </button>

        {/* Info box */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5">
          <h3 className="font-semibold text-blue-800 mb-2">How the form works</h3>
          <ul className="space-y-1 text-sm text-blue-700">
            <li>• The form appears <strong>after</strong> the customer plays the game</li>
            <li>• They must submit the form before their prize is revealed</li>
            <li>• The <strong>Promoter</strong> dropdown is always shown and always required</li>
            <li>• Active fields are shown; inactive fields are hidden from customers</li>
            <li>• Required fields must be filled before the customer can submit</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
