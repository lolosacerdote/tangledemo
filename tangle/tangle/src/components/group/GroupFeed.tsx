"use client";

import { useEffect, useRef, useState } from "react";
import { PostCard, type PostCardProps } from "@/components/common/PostCard";
import { Button } from "@/components/ui/button";
import { COPY } from "@/lib/stores/toastStore";

const PAGE_SIZE = 20;

interface GroupFeedProps {
  groupId: string;
  initialPosts: PostCardProps[];
  loadMore: (from: number, to: number) => Promise<PostCardProps[]>;
  onPublish?: () => void;
}

export function GroupFeed({ initialPosts, loadMore, onPublish }: GroupFeedProps) {
  const [posts, setPosts] = useState(initialPosts);
  const [hasMore, setHasMore] = useState(initialPosts.length === PAGE_SIZE);
  const [loading, setLoading] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!hasMore) return;
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(async (entries) => {
      if (entries[0].isIntersecting && !loading) {
        setLoading(true);
        const next = await loadMore(posts.length, posts.length + PAGE_SIZE - 1);
        setPosts((prev) => [...prev, ...next]);
        setHasMore(next.length === PAGE_SIZE);
        setLoading(false);
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [posts.length, hasMore, loading, loadMore]);

  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-10">
        <p className="text-center text-[14px] text-[var(--text-muted)]">{COPY.emptyPosts}</p>
        {onPublish && (
          <Button variant="primary" onClick={onPublish}>
            Publicar
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {posts.map((post) => (
        <PostCard key={post.id} {...post} />
      ))}
      {hasMore && <div ref={sentinelRef} className="h-4" />}
    </div>
  );
}
