

type TaskDeleteProps = {
  onDelete: () => void
}


export function TaskDelete({ onDelete }: TaskDeleteProps) {
  return (
    <button type='button' onClick={onDelete}>
      删除
    </button>
  )
}
