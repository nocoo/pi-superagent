import { type FormEvent, type KeyboardEvent, useId, useRef, useState } from "react";
import { Button } from "@nocoo/basalt/components/button";
import { Textarea } from "@nocoo/basalt/components/textarea";
import { ArrowUp } from "@nocoo/basalt/icons";

export interface ChatComposerProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  label?: string;
  placeholder?: string;
  onSend: (text: string) => void | Promise<void>;
  sendLabel?: string;
  className?: string;
}

export function ChatComposer({
  disabled = false,
  label = "Message",
  placeholder,
  onSend,
  sendLabel = "Send message",
  className,
  value,
  defaultValue = "",
  onValueChange,
}: ChatComposerProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string>();
  const ref = useRef<HTMLTextAreaElement>(null);
  const composingRef = useRef(false);
  const errorId = useId();

  const text = value ?? uncontrolled;
  const update = (next: string) => {
    if (value === undefined) setUncontrolled(next);
    onValueChange?.(next);
    if (error) setError(undefined);
  };

  const trimmed = text.trim();
  const canSend = !disabled && !pending && trimmed.length > 0;

  const submit = async () => {
    if (!canSend) return;
    setPending(true);
    setError(undefined);
    try {
      await onSend(trimmed);
      if (value === undefined) setUncontrolled("");
      ref.current?.focus();
    } catch (err) {
      setError(err instanceof Error ? err.message : "发送失败");
    } finally {
      setPending(false);
    }
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    void submit();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (composingRef.current || event.nativeEvent.isComposing || event.keyCode === 229) return;
    if (event.key !== "Enter" || event.shiftKey) return;
    event.preventDefault();
    void submit();
  };

  return (
    <form
      className={
        className
          ? `flex shrink-0 flex-col gap-basalt-control-gap ${className}`
          : "flex shrink-0 flex-col gap-basalt-control-gap"
      }
      onSubmit={onSubmit}
    >
      <Textarea
        ref={ref}
        value={text}
        onChange={(event) => update(event.target.value)}
        onCompositionStart={() => {
          composingRef.current = true;
        }}
        onCompositionEnd={() => {
          composingRef.current = false;
        }}
        onKeyDown={onKeyDown}
        rows={2}
        autoResize
        maxRows={8}
        placeholder={placeholder}
        disabled={disabled || pending}
        aria-label={label}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      />
      <div className="flex items-center justify-between gap-basalt-control-gap">
        {error ? (
          <p id={errorId} role="alert" className="text-basalt-sm text-basalt-danger">
            {error}
          </p>
        ) : (
          <span />
        )}
        <Button
          type="submit"
          size="icon"
          disabled={!canSend}
          loading={pending}
          aria-label={sendLabel}
          icon={<ArrowUp aria-hidden="true" />}
        />
      </div>
    </form>
  );
}
