import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { formatRelativeDate } from "@/lib/utils/format";

export interface PostCardProps {
  id: string;
  content: string;
  imageUrl?: string;
  author: { id: string; name: string; avatar?: string };
  createdAt: string;
  groupId: string;
  enableComments?: boolean;
}

export function PostCard({ content, imageUrl, author, createdAt }: PostCardProps) {
  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <Avatar src={author.avatar} fallback={author.name} size={40} />
        <div className="flex flex-col">
          <span className="text-[16px] font-medium text-[var(--text)]">{author.name}</span>
          <span className="text-[14px] text-[var(--text-muted)]">{formatRelativeDate(createdAt)}</span>
        </div>
      </div>

      <p className="whitespace-pre-wrap text-[16px] text-[var(--text)]">{content}</p>

      {imageUrl && (
        <div className="relative aspect-square w-full overflow-hidden rounded-[var(--radius-md)]">
          <Image src={imageUrl} alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 600px" />
        </div>
      )}
    </Card>
  );
}
