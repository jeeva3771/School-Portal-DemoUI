import { useState } from 'react';
import { CheckCircle2, Eye, Pencil, Send } from 'lucide-react';
import { useParent } from '../../context/ParentContext';
import { useSchoolData } from '../../context/SchoolDataContext';
import { CLASSES, ENQUIRY_TOPICS, USERS, getStudent } from '../../data';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useForm } from '../../hooks/useForm';
import { formatDateTime } from '../../utils/dates';
import { compact, minLength, requiredText } from '../../utils/validators';
import { Alert, Badge, Button, Card, CardHeader, ErrorSummary, FormActions, RequiredNote, SelectField, TextareaField } from '../../components/ui';
import { PageHeader } from '../../components/layout/PageHeader';

const LABELS = { childId: 'Child', topic: 'Topic', message: 'Message' };
const MESSAGE_MAX = 800;
const topicOf = (value) => ENQUIRY_TOPICS.find((t) => t.value === value);

const validate = (v) =>
  compact({
    childId: requiredText(v.childId, 'Choose which child this is about.'),
    topic: requiredText(v.topic, 'Choose a topic so we can send this to the right team.'),
    message: requiredText(v.message, 'Write your message.') ?? minLength(v.message, 20, 'Please add a little more detail (at least 20 characters).'),
  });

export default function EnquiryPage() {
  useDocumentTitle('School enquiry');
  const { children, selectedChild } = useParent();
  const { state, sendEnquiry } = useSchoolData();
  const [step, setStep] = useState('edit'); // 'edit' | 'preview' | 'sent'
  const [sent, setSent] = useState(null);
  const form = useForm({ initialValues: { childId: selectedChild.id, topic: '', message: '' }, validate });

  const crumbs = [{ label: 'Dashboard', to: '/parent' }, { label: 'School enquiry' }];
  const childOptions = children.map((c) => ({ value: c.id, label: `${c.name} (${CLASSES[c.classId].name})` }));
  const topicOptions = ENQUIRY_TOPICS.map((t) => ({ value: t.value, label: t.label }));
  const history = state.enquiries.filter((e) => USERS.parent.childIds.includes(e.childId));

  const v = form.values;
  const topic = topicOf(v.topic);
  const about = getStudent(v.childId);

  // ── Sent ────────────────────────────────────────────────────
  if (step === 'sent' && sent) {
    return (
      <>
        <PageHeader title="Enquiry sent" breadcrumbs={crumbs} />
        <Card className="max-w-2xl">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-8 w-8 shrink-0 text-emerald-700" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Thanks — we’ve got your message</h2>
              <p className="mt-1 text-sm text-slate-700">
                The {topicOf(sent.topic).department} will reply by email within 2 school days. Your reference is{' '}
                <span className="font-semibold" data-testid="enquiry-ref">
                  {sent.id}
                </span>
                .
              </p>
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <Button to="/parent">Back to dashboard</Button>
            <Button
              variant="secondary"
              onClick={() => {
                form.reset({ childId: selectedChild.id, topic: '', message: '' });
                setSent(null);
                setStep('edit');
              }}
            >
              Send another enquiry
            </Button>
          </div>
        </Card>
      </>
    );
  }

  // ── Confirmation preview ────────────────────────────────────
  if (step === 'preview') {
    return (
      <>
        <PageHeader
          title="Check your enquiry"
          description="Nothing has been sent yet."
          breadcrumbs={[crumbs[0], { label: 'School enquiry' }, { label: 'Preview' }]}
          back={{ to: '/parent', label: 'Back to dashboard' }}
        />
        <div className="max-w-2xl space-y-5">
          <Alert tone="info" title="Please review before sending">
            Use “Edit enquiry” to make changes — what you wrote is kept.
          </Alert>
          <Card aria-labelledby="preview-title">
            <CardHeader id="preview-title" title="Enquiry preview" />
            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">To</dt>
                <dd className="mt-0.5 font-medium text-slate-900">{topic.department}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">About</dt>
                <dd className="mt-0.5 font-medium text-slate-900">
                  {about.name} · {CLASSES[about.classId].name}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">Topic</dt>
                <dd className="mt-0.5 font-medium text-slate-900">{topic.label}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-600">Message</dt>
                <dd className="mt-1 whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-slate-900">{v.message.trim()}</dd>
              </div>
            </dl>
          </Card>
          <FormActions>
            <Button variant="secondary" icon={Pencil} onClick={() => setStep('edit')}>
              Edit enquiry
            </Button>
            <Button
              icon={Send}
              onClick={() => {
                setSent(sendEnquiry({ childId: v.childId, topic: v.topic, message: v.message }));
                setStep('sent');
              }}
            >
              Send enquiry
            </Button>
          </FormActions>
        </div>
      </>
    );
  }

  // ── Form ────────────────────────────────────────────────────
  const onSubmit = form.handleSubmit(() => setStep('preview'));

  return (
    <>
      <PageHeader
        title="School enquiry"
        description="Ask the school a question. You’ll preview it before it’s sent."
        breadcrumbs={crumbs}
        back={{ to: '/parent', label: 'Back to dashboard' }}
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <form onSubmit={onSubmit} noValidate className="space-y-5 lg:col-span-3">
          <ErrorSummary errors={form.errors} labels={LABELS} />
          <Card className="space-y-5">
            <RequiredNote />
            <SelectField {...form.bind('childId')} label="Child" required options={childOptions} placeholder="Select a child" />
            <SelectField {...form.bind('topic')} label="Topic" required options={topicOptions} placeholder="Select a topic" />
            <TextareaField
              {...form.bind('message')}
              label="Message"
              required
              rows={7}
              maxLength={MESSAGE_MAX}
              hint="Include dates or names if they help us respond faster."
            />
          </Card>
          <FormActions>
            <Button to="/parent" variant="secondary">
              Cancel
            </Button>
            <Button type="submit" icon={Eye}>
              Review enquiry
            </Button>
          </FormActions>
        </form>

        <Card aria-labelledby="history-title" className="h-fit lg:col-span-2">
          <CardHeader id="history-title" title="Your recent enquiries" />
          {history.length === 0 ? (
            <p className="text-sm text-slate-600">You haven’t sent any enquiries yet.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {history.map((e) => (
                <li key={e.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900">
                      {e.id} · {topicOf(e.topic).label}
                    </p>
                    <Badge tone={e.status === 'replied' ? 'success' : 'info'} icon={e.status === 'replied' ? CheckCircle2 : Send}>
                      {e.status === 'replied' ? 'Replied' : 'Sent'}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-600">
                    {getStudent(e.childId).firstName} · {formatDateTime(e.sentAt)}
                  </p>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-700">{e.message}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
