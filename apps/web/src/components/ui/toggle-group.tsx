import {
  Item,
  Root,
  type ToggleGroupItemProps,
  type ToggleGroupSingleProps,
} from '@radix-ui/react-toggle-group';
import { cn } from '@/lib/utils';

function ToggleGroup({ className, ...props }: Omit<ToggleGroupSingleProps, 'type'>) {
  return (
    <Root
      type="single"
      className={cn(
        'inline-flex gap-1.5 rounded-lg bg-white p-1 border border-border-light shadow-sm',
        className,
      )}
      {...props}
    />
  );
}

function ToggleGroupItem({ className, ...props }: ToggleGroupItemProps) {
  return (
    <Item
      className={cn(
        'flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-md text-[13px] font-medium text-text-secondary transition data-[state=on]:bg-primary-600 data-[state=on]:text-white data-[state=on]:font-semibold data-[state=on]:shadow-sm hover:data-[state=off]:text-text hover:data-[state=off]:bg-border-light',
        className,
      )}
      {...props}
    />
  );
}

export { ToggleGroup, ToggleGroupItem };
