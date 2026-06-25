interface AnalysisCommentProps {
  text: string;
}

export default function AnalysisComment({ text }: AnalysisCommentProps) {
  return (
    <div className="analysis-comment">
      <p>{text}</p>
    </div>
  );
}
