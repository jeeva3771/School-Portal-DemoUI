import { useRef, useState } from 'react';
import { FileText, UploadCloud, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { formatBytes } from '../../utils/format';
import { FILE_RULES } from '../../utils/validators';
import { FieldShell } from './Fields';
import { Button } from './Button';

/**
 * File picker with a drop target and a visible "selected file" row.
 * `file` is plain metadata ({ name, size }) so it survives failed validation.
 */
export function FileField({ name = 'file', label, required, hint, error, file, onChange }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const pick = (f) => onChange(f ? { name: f.name, size: f.size } : null);

  const remove = () => {
    if (inputRef.current) inputRef.current.value = '';
    onChange(null);
    inputRef.current?.focus();
  };

  return (
    <FieldShell name={name} label={label} required={required} hint={hint} error={error}>
      {({ id, describedBy, invalid }) => (
        <div>
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              pick(e.dataTransfer.files?.[0]);
            }}
            className="relative"
          >
            <input
              ref={inputRef}
              id={id}
              name={name}
              type="file"
              accept={FILE_RULES.allowedExtensions.map((e) => `.${e}`).join(',')}
              onChange={(e) => pick(e.target.files?.[0])}
              aria-required={required || undefined}
              aria-invalid={invalid || undefined}
              aria-describedby={describedBy}
              className="peer sr-only"
            />
            <label
              htmlFor={id}
              className={cn(
                'flex min-h-28 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed px-4 py-5 text-center transition-colors',
                'peer-focus-visible:ring-2 peer-focus-visible:ring-brand-600 peer-focus-visible:ring-offset-2',
                invalid ? 'border-red-500 bg-red-50/50' : dragging ? 'border-brand-600 bg-brand-50' : 'border-slate-300 bg-slate-50 hover:border-brand-400 hover:bg-brand-50/60',
              )}
            >
              <UploadCloud className="h-6 w-6 text-brand-700" aria-hidden="true" />
              <span className="text-sm font-semibold text-brand-900">{file ? 'Choose a different file' : 'Choose a file'}</span>
              <span className="text-sm text-slate-600">or drag and drop it here</span>
            </label>
          </div>

          <div aria-live="polite">
            {file && (
              <div className="mt-3 flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">Selected file</p>
                  <p className="break-all text-sm font-semibold text-slate-900" data-testid="selected-filename">
                    {file.name}
                  </p>
                  <p className="text-sm text-slate-600">{formatBytes(file.size)}</p>
                </div>
                <Button variant="ghost" size="sm" icon={X} onClick={remove} aria-label={`Remove ${file.name}`}>
                  Remove
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </FieldShell>
  );
}
