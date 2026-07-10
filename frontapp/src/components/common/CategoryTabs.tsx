import { GripVertical, LayoutGrid, type LucideIcon } from "lucide-react";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  horizontalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

type TabValue<T extends string> = T | "전체";

interface CategoryTabsProps<T extends string> {
  categories: T[];
  labels: Record<T, string>;
  icons: Record<T, LucideIcon>;
  value: TabValue<T>;
  onChange: (value: TabValue<T>) => void;
  /** 넘기면 각 탭에 작은 손잡이가 붙어서, 그걸 끌면 순서를 바꿀 수 있다 */
  onReorder?: (categories: T[]) => void;
}

const PILL_TONE = {
  active: "bg-point-600 text-white",
  inactive:
    "bg-zinc-200 text-zinc-900 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700",
};

function SortableTab<T extends string>({
  id,
  active,
  Icon,
  label,
  onClick,
  draggable,
}: {
  id: T;
  active: boolean;
  Icon: LucideIcon;
  label: string;
  onClick: () => void;
  draggable: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled: !draggable,
  });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`flex shrink-0 items-stretch overflow-hidden rounded-full transition-colors ${
        isDragging ? "z-10 opacity-80 shadow-md" : ""
      } ${active ? PILL_TONE.active : PILL_TONE.inactive}`}
    >
      <button
        type="button"
        role="tab"
        aria-selected={active}
        onClick={onClick}
        className={`flex items-center gap-1.5 py-1.5 pl-3.5 text-base font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-500 active:scale-95 ${
          draggable ? "pr-1" : "pr-3.5"
        }`}
      >
        <Icon aria-hidden size={15} strokeWidth={2} />
        {label}
      </button>
      {draggable ? (
        // 이 손잡이만 touch-action: none — 여기서 시작한 터치만 드래그로 가져가고,
        // 나머지 탭 영역은 그대로 눌러서 선택하거나 가로로 스크롤할 수 있다.
        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label={`${label} 순서 변경`}
          className="touch-none flex items-center py-1.5 pl-1 pr-3 opacity-60 hover:opacity-100 active:cursor-grabbing"
        >
          <GripVertical aria-hidden size={14} strokeWidth={2} />
        </button>
      ) : null}
    </div>
  );
}

export function CategoryTabs<T extends string>({
  categories,
  labels,
  icons,
  value,
  onChange,
  onReorder,
}: CategoryTabsProps<T>) {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }));

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = categories.indexOf(active.id as T);
    const newIndex = categories.indexOf(over.id as T);
    if (oldIndex === -1 || newIndex === -1) return;
    onReorder?.(arrayMove(categories, oldIndex, newIndex));
  }

  const allTab = (
    <button
      key="전체"
      type="button"
      role="tab"
      aria-selected={value === "전체"}
      onClick={() => onChange("전체")}
      className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-500 active:scale-95 ${
        value === "전체" ? PILL_TONE.active : PILL_TONE.inactive
      }`}
    >
      <LayoutGrid aria-hidden size={15} strokeWidth={2} />
      전체
    </button>
  );

  const tabButtons = categories.map((cat) => (
    <SortableTab
      key={cat}
      id={cat}
      active={value === cat}
      Icon={icons[cat]}
      label={labels[cat]}
      onClick={() => onChange(cat)}
      draggable={Boolean(onReorder)}
    />
  ));

  if (!onReorder) {
    return (
      <div role="tablist" aria-label="카테고리" className="flex gap-2 overflow-x-auto pb-1">
        {allTab}
        {tabButtons}
      </div>
    );
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div role="tablist" aria-label="카테고리" className="flex gap-2 overflow-x-auto pb-1">
        {allTab}
        <SortableContext items={categories} strategy={horizontalListSortingStrategy}>
          {tabButtons}
        </SortableContext>
      </div>
    </DndContext>
  );
}

export type { TabValue };
