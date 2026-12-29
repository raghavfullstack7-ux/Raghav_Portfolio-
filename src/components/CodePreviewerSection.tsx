import { useState } from 'react';
import { Check, Code2, Copy, Eye, Hash, WrapText } from 'lucide-react';
import { CODE_FILES, type CodeFile } from '../data/portfolio';

type ViewMode = 'split' | 'code' | 'preview';

interface Token {
  text: string;
  className: string;
}

const KEYWORD_SET = new Set([
  'import',
  'from',
  'export',
  'function',
  'const',
  'let',
  'return',
  'true',
  'false',
  'number',
  'string',
  'if',
  'else',
]);

function tokenizeLine(line: string, language: 'tsx' | 'css'): Token[] {
  const trimmed = line.trim();
  if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) {
    return [{ text: line, className: 'text-[#6c6578]' }];
  }

  const tokens: Token[] = [];
  const regex =
    language === 'css'
      ? /(--[a-zA-Z0-9-]+|#[0-9a-fA-F]{3,6}|'[^']*'|"[^"]*"|\b[a-zA-Z-]+(?=\s*:)|[{}():;.,])/g
      : /('[^']*'|"[^"]*"|`[^`]*`|\b[a-zA-Z_][a-zA-Z0-9_]*\b|[{}()[\]<>:=;,.!?/+-]+)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: line.slice(lastIndex, match.index), className: 'text-[#d4ced9]' });
    }

    const word = match[0];
    let colorClass = 'text-[#d4ced9]';

    if (language === 'css') {
      if (word.startsWith('--')) colorClass = 'text-[#93c5fd]';
      else if (word.startsWith('#')) colorClass = 'text-[#5eead4]';
      else if (word.startsWith("'") || word.startsWith('"')) colorClass = 'text-[#fcd34d]';
      else if (/^[a-zA-Z-]+$/.test(word)) colorClass = 'text-[#eae5ec]';
      else colorClass = 'text-[#766f7d]';
    } else {
      if (word.startsWith("'") || word.startsWith('"') || word.startsWith('`')) {
        colorClass = 'text-[#fcd34d]';
      } else if (KEYWORD_SET.has(word)) {
        colorClass = 'text-[#5eead4]';
      } else if (/^[A-Z][a-zA-Z0-9_]*$/.test(word)) {
        colorClass = 'text-[#93c5fd]';
      } else if (/^[0-9]+$/.test(word)) {
        colorClass = 'text-[#86efac]';
      } else if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(word)) {
        colorClass = 'text-[#eae5ec]';
      } else {
        colorClass = 'text-[#766f7d]';
      }
    }

    tokens.push({ text: word, className: colorClass });
    lastIndex = match.index + word.length;
  }

  if (lastIndex < line.length) {
    tokens.push({ text: line.slice(lastIndex), className: 'text-[#d4ced9]' });
  }

  return tokens.length > 0 ? tokens : [{ text: ' ', className: 'text-[#d4ced9]' }];
}

function DentalBookingPreview() {
  const services = ['Checkup', 'Cleaning', 'Whitening'];
  const slots = ['10:00 AM', '11:30 AM', '02:00 PM', '04:30 PM'];
  const [service, setService] = useState(services[0]);
  const [slot, setSlot] = useState(slots[0]);
  const [booked, setBooked] = useState(false);

  return (
    <div className="w-full max-w-sm rounded-xl border border-[#26222e] bg-[#0b080c] p-5">
      <h4 className="font-display text-lg font-semibold text-[#eae5ec]">Book Consultation</h4>
      <p className="mt-1 text-xs text-[#a7a0ae]">Select treatment and preferred time slot.</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {services.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setService(item);
              setBooked(false);
            }}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              service === item
                ? 'bg-[#5eead4] text-[#0b080c]'
                : 'border border-[#2c2736] text-[#d4ced9] hover:border-[#3f384e]'
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {slots.map((time) => (
          <button
            key={time}
            type="button"
            onClick={() => {
              setSlot(time);
              setBooked(false);
            }}
            className={`rounded-md border px-3 py-2 font-mono text-xs tabular-nums transition-colors ${
              slot === time
                ? 'border-[#5eead4]/70 bg-[#102421] text-[#5eead4]'
                : 'border-[#26222e] bg-[#121016] text-[#a7a0ae] hover:text-[#eae5ec]'
            }`}
          >
            {time}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setBooked(true)}
        className={`mt-4 w-full rounded-lg py-2.5 text-xs font-semibold transition-colors ${
          booked
            ? 'border border-[#2c6b60] bg-[#102a26] text-[#5eead4]'
            : 'bg-[#5eead4] text-[#0b080c] hover:bg-[#99f6e4]'
        }`}
      >
        {booked ? `Confirmed · ${service} at ${slot}` : 'Confirm Appointment'}
      </button>
    </div>
  );
}

function TajMenuPreview() {
  const dishes = [
    { name: 'Butter Chicken', category: 'Mains', price: '₹420' },
    { name: 'Dal Makhani', category: 'Mains', price: '₹340' },
    { name: 'Paneer Tikka', category: 'Starters', price: '₹310' },
    { name: 'Crispy Corn', category: 'Starters', price: '₹260' },
    { name: 'Garlic Naan', category: 'Breads', price: '₹95' },
  ];
  const categories = ['All', 'Starters', 'Mains', 'Breads'];
  const [active, setActive] = useState('All');
  const visible = active === 'All' ? dishes : dishes.filter((d) => d.category === active);

  return (
    <div className="w-full max-w-sm rounded-xl border border-[#26222e] bg-[#0b080c] p-5">
      <h4 className="font-display text-lg font-semibold text-[#eae5ec]">The Taj Menu</h4>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              active === cat
                ? 'bg-[#5eead4] text-[#0b080c]'
                : 'border border-[#2c2736] text-[#d4ced9] hover:border-[#3f384e]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <ul className="mt-4 divide-y divide-[#26222e]">
        {visible.map((dish) => (
          <li key={dish.name} className="flex items-center justify-between py-2.5 text-sm">
            <div>
              <p className="font-medium text-[#eae5ec]">{dish.name}</p>
              <p className="text-[11px] text-[#766f7d]">{dish.category}</p>
            </div>
            <span className="font-mono text-xs tabular-nums text-[#5eead4]">{dish.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function WeddingChecklistPreview() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Venue walkthrough & lighting plan', done: true },
    { id: 2, title: 'Floral mandap palette approval', done: false },
    { id: 3, title: 'Sound & dusk schedule lock', done: false },
    { id: 4, title: 'Guest welcome desk signage', done: true },
  ]);
  const doneCount = tasks.filter((t) => t.done).length;

  const toggle = (id: number) => {
    setTasks((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  return (
    <div className="w-full max-w-sm rounded-xl border border-[#26222e] bg-[#0b080c] p-5">
      <div className="flex items-center justify-between">
        <h4 className="font-display text-lg font-semibold text-[#eae5ec]">Planning Milestones</h4>
        <span className="font-mono text-xs tabular-nums text-[#5eead4]">
          {doneCount}/{tasks.length} Done
        </span>
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#26222e]">
        <div
          className="h-full origin-left rounded-full bg-[#5eead4] transition-transform duration-200"
          style={{ transform: `scaleX(${doneCount / tasks.length})` }}
        />
      </div>
      <div className="mt-4 space-y-2">
        {tasks.map((task) => (
          <button
            key={task.id}
            type="button"
            onClick={() => toggle(task.id)}
            className="flex w-full items-center gap-3 rounded-lg border border-[#26222e] bg-[#121016] px-3 py-2.5 text-left text-xs transition-colors hover:border-[#3b3448]"
          >
            <span
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                task.done
                  ? 'border-[#5eead4] bg-[#5eead4] text-[#0b080c]'
                  : 'border-[#524b60]'
              }`}
            >
              {task.done && <Check className="h-3 w-3 stroke-[3]" />}
            </span>
            <span className={task.done ? 'text-[#766f7d] line-through' : 'text-[#eae5ec]'}>
              {task.title}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function ThemeTokensPreview() {
  const swatches = [
    { label: 'Obsidian Canvas', hex: '#0b080c', role: 'Primary Ground' },
    { label: 'Surface Panel', hex: '#121016', role: 'Cards & Docks' },
    { label: 'Hairline Border', hex: '#26222e', role: 'Dividers' },
    { label: 'Luminous Teal', hex: '#5eead4', role: '3D Rim & Accent' },
  ];

  return (
    <div className="w-full max-w-sm rounded-xl border border-[#26222e] bg-[#0b080c] p-5">
      <h4 className="font-display text-lg font-semibold text-[#eae5ec]">3D Portfolio Palette</h4>
      <p className="mt-1 text-xs text-[#a7a0ae]">
        Obsidian depth paired with luminous teal highlights.
      </p>
      <div className="mt-4 space-y-2.5">
        {swatches.map((item) => (
          <div
            key={item.hex}
            className="flex items-center justify-between rounded-lg border border-[#26222e] bg-[#121016] px-3 py-2"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-6 w-6 rounded-md border border-white/15"
                style={{ backgroundColor: item.hex }}
              />
              <div>
                <p className="text-xs font-medium text-[#eae5ec]">{item.label}</p>
                <p className="text-[11px] text-[#766f7d]">{item.role}</p>
              </div>
            </div>
            <span className="font-mono text-xs tabular-nums text-[#a7a0ae]">{item.hex}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function renderLivePreview(id: CodeFile['id']) {
  switch (id) {
    case 'dental':
      return <DentalBookingPreview />;
    case 'taj':
      return <TajMenuPreview />;
    case 'wedding':
      return <WeddingChecklistPreview />;
    case 'theme':
      return <ThemeTokensPreview />;
  }
}

export function CodePreviewerSection() {
  const [activeFileId, setActiveFileId] = useState<CodeFile['id']>('dental');
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [showLines, setShowLines] = useState(true);
  const [wordWrap, setWordWrap] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeFile = CODE_FILES.find((f) => f.id === activeFileId) ?? CODE_FILES[0];
  const lines = activeFile.code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="code" className="border-b border-[#26222e] py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-widest uppercase text-[#5eead4]">
              Interactive Code Studio
            </p>
            <h2 className="mt-2 text-balance font-display text-4xl font-semibold text-[#eae5ec] lg:text-5xl">
              Code <span className="text-[#5eead4]">Previewer</span>
            </h2>
            <p className="mt-3 text-base text-[#a7a0ae]">
              Inspect syntax-highlighted components right next to working interactive UI outputs.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Code preview layout"
            className="flex items-center gap-1 self-start rounded-lg border border-[#26222e] bg-[#121016] p-1 md:self-auto"
          >
            {(
              [
                { id: 'split', label: 'Split View' },
                { id: 'code', label: 'Code Only' },
                { id: 'preview', label: 'Preview Only' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={viewMode === tab.id}
                onClick={() => setViewMode(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  viewMode === tab.id
                    ? 'bg-[#5eead4] text-[#0b080c]'
                    : 'text-[#a7a0ae] hover:text-[#eae5ec]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-[#26222e] bg-[#0e0b12]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#26222e] bg-[#121016] px-3 py-2.5 sm:px-4">
            <div className="custom-scroll flex items-center gap-1 overflow-x-auto pb-0.5 sm:pb-0">
              {CODE_FILES.map((file) => {
                const isActive = file.id === activeFile.id;
                return (
                  <button
                    key={file.id}
                    type="button"
                    onClick={() => {
                      setActiveFileId(file.id);
                      setCopied(false);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'border border-[#322c3f] bg-[#1c1824] text-[#5eead4]'
                        : 'border border-transparent text-[#a7a0ae] hover:bg-[#17141e] hover:text-[#eae5ec]'
                    }`}
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    {file.filename}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-label="Toggle line numbers"
                aria-pressed={showLines}
                onClick={() => setShowLines((prev) => !prev)}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#26222e] transition-colors ${
                  showLines ? 'bg-[#1c1824] text-[#eae5ec]' : 'text-[#766f7d] hover:text-[#eae5ec]'
                }`}
              >
                <Hash className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Toggle word wrap"
                aria-pressed={wordWrap}
                onClick={() => setWordWrap((prev) => !prev)}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#26222e] transition-colors ${
                  wordWrap ? 'bg-[#1c1824] text-[#eae5ec]' : 'text-[#766f7d] hover:text-[#eae5ec]'
                }`}
              >
                <WrapText className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#2c2736] bg-[#17141e] px-3 text-xs font-medium text-[#eae5ec] whitespace-nowrap transition-colors hover:border-[#5eead4]/70 hover:text-[#5eead4]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#5eead4]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Code
                  </>
                )}
              </button>
            </div>
          </div>

          <div className={`grid grid-cols-1 ${viewMode === 'split' ? 'lg:grid-cols-12' : ''}`}>
            {viewMode !== 'preview' && (
              <div
                className={`${
                  viewMode === 'split'
                    ? 'border-b border-[#26222e] lg:col-span-7 lg:border-r lg:border-b-0'
                    : ''
                }`}
              >
                <div className="custom-scroll max-h-[460px] overflow-auto bg-[#09070b] p-5 font-mono text-[13px] leading-6">
                  <pre className={wordWrap ? 'whitespace-pre-wrap break-words' : 'whitespace-pre'}>
                    <code>
                      {lines.map((line, lineIdx) => (
                        <div key={lineIdx} className="flex">
                          {showLines && (
                            <span
                              aria-hidden="true"
                              className="mr-5 w-7 shrink-0 select-none text-right tabular-nums text-[#524b60]"
                            >
                              {lineIdx + 1}
                            </span>
                          )}
                          <span>
                            {tokenizeLine(line, activeFile.language).map((token, tokenIdx) => (
                              <span key={tokenIdx} className={token.className}>
                                {token.text}
                              </span>
                            ))}
                          </span>
                        </div>
                      ))}
                    </code>
                  </pre>
                </div>
              </div>
            )}

            {viewMode !== 'code' && (
              <div
                className={`flex flex-col justify-between bg-[#121016] p-6 ${
                  viewMode === 'split' ? 'lg:col-span-5' : ''
                }`}
              >
                <div className="mb-4 flex items-center justify-between gap-2 text-xs text-[#766f7d]">
                  <span className="inline-flex items-center gap-1.5 text-[#d4ced9]">
                    <Eye className="h-3.5 w-3.5 text-[#5eead4]" />
                    Interactive Output · {activeFile.projectLabel}
                  </span>
                  <span className="font-mono uppercase">{activeFile.language}</span>
                </div>

                <div className="flex flex-1 items-center justify-center py-2">
                  {renderLivePreview(activeFile.id)}
                </div>

                <p className="mt-5 border-t border-[#26222e] pt-4 text-xs leading-relaxed text-[#a7a0ae]">
                  {activeFile.description}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
