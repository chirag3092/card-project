import {
  BellIcon,
  ChatPinIcon,
  FilterIcon,
  ToggleIcon
} from '@/components/icons';
import Avatar from '@/components/ui/Avatar';
import { comments } from '@/lib/data';
import { formatDate } from '@/lib/utils';

export default function CommentPanel() {
  const grouped = [
    { title: 'Admin viewing own card - 36', items: [comments[0]] },
    { title: 'Debit card - 26', items: comments.slice(1) }
  ];

  return (
    <aside className="hidden w-[360px] flex-shrink-0 border-l border-border bg-white lg:flex lg:flex-col">
      <div className="border-b border-border p-4">
        <div className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-muted">
          <input
            className="w-full bg-transparent text-sm text-navy outline-none placeholder:text-muted"
            placeholder="Make a comment"
          />
          <ChatPinIcon className="h-4 w-4 text-muted" />
        </div>
        <div className="mt-3 flex items-center justify-end gap-3 text-sm font-semibold text-muted">
          <button className="hover:text-navy">Cancel</button>
          <button className="rounded-full bg-muted/20 px-4 py-1 text-muted" disabled>
            Submit
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {grouped.map(section => (
          <div key={section.title} className="border-b border-border">
            <div className="bg-white px-4 py-3 text-sm font-semibold text-navy">
              {section.title}
            </div>
            <div className="space-y-4 px-4 pb-4">
              {section.items.map(comment => (
                <div key={comment.id} className="flex gap-3">
                  <Avatar label={comment.author} color={comment.avatarColor} size="sm" />
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2 text-sm font-semibold text-navy">
                      {comment.author}
                      {comment.role && (
                        <span className="text-xs font-normal text-muted">{comment.role}</span>
                      )}
                      {comment.badge && (
                        <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-amber-400 text-[11px] text-white">
                          {comment.badge}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-muted">
                      {formatDate(comment.date)} {comment.edited ? '(edited)' : ''}
                    </div>
                    <div className="whitespace-pre-line text-sm text-navy">{comment.message}</div>
                    <button className="text-xs font-semibold text-muted hover:text-azure">
                      Reply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto border-t border-border px-4 py-3 text-sm text-slate">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold text-navy">
            <ToggleIcon className="h-6 w-10" /> All screen comments
          </div>
          <div className="flex gap-3 text-muted">
            <BellIcon className="h-5 w-5" />
            <FilterIcon className="h-5 w-5" />
          </div>
        </div>
      </div>
    </aside>
  );
}
