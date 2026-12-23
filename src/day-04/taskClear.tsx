type TaskClearProps = {
  onClear: () => void
}



export function TaskClear({ onClear }: TaskClearProps) {
  return (
    <button type="button" onClick={onClear}>清空任务</button>
  )
}
