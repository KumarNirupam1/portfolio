type ResumePreviewProps = {
  embedUrl: string;
  className?: string;
};

function ResumePreview({ embedUrl, className = "" }: ResumePreviewProps) {
  return (
    <div className={className}>
      <div className="overflow-hidden rounded-xl border border-border bg-muted/20 h-[calc(100vh)]">
        <iframe
          src={embedUrl}
          title="Kumar Nirupam Resume"
          className="h-full w-full bg-background"
          loading="lazy"
        />
      </div>
    </div>
  );
}

export default ResumePreview;