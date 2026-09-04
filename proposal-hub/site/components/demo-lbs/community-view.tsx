"use client";

import { useState } from "react";
import { PenLine, MessagesSquare, User2, X } from "lucide-react";
import { useDemo } from "@/lib/demo-lbs/store";
import type { Post } from "@/lib/demo-lbs/data";
import { useToast } from "./toast";
import { Button, EmptyState, Field, Input, Textarea } from "./ui";

export default function CommunityView() {
  const { state, hydrated, addPost } = useDemo();
  const toast = useToast();
  const [writing, setWriting] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    const p: Post = {
      id: "p" + Date.now(),
      title: title.trim(),
      body: body.trim(),
      author: "나",
      createdAtLabel: "방금 전",
    };
    addPost(p);
    setTitle("");
    setBody("");
    setWriting(false);
    toast("게시글을 등록했습니다.");
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-ink">동네 커뮤니티</h2>
          <p className="text-sm text-muted">
            강남 지역 이웃들과 매장 후기·정보를 나눠요.
          </p>
        </div>
        {!writing && (
          <Button size="sm" onClick={() => setWriting(true)}>
            <PenLine className="h-4 w-4" /> 글쓰기
          </Button>
        )}
      </div>

      {writing && (
        <form
          onSubmit={submit}
          className="mb-4 space-y-3 rounded-[5px] border border-line bg-surface p-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-ink">새 글 작성</h3>
            <button
              type="button"
              onClick={() => setWriting(false)}
              className="text-muted hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <Field label="제목">
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="제목을 입력하세요"
              required
            />
          </Field>
          <Field label="내용">
            <Textarea
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="이웃과 나누고 싶은 내용을 적어주세요"
              required
            />
          </Field>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setWriting(false)}
            >
              취소
            </Button>
            <Button type="submit" size="sm">
              등록
            </Button>
          </div>
        </form>
      )}

      {!hydrated ? (
        <div className="space-y-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-24 animate-pulse rounded-[5px] border border-line bg-soft/50"
            />
          ))}
        </div>
      ) : state.posts.length === 0 ? (
        <EmptyState
          icon={MessagesSquare}
          title="첫 글을 남겨보세요"
          desc="아직 게시글이 없습니다."
        />
      ) : (
        <div className="space-y-2">
          {state.posts.map((p) => (
            <article
              key={p.id}
              className="rounded-[5px] border border-line bg-surface p-4 transition-colors hover:border-primary/30"
            >
              <h3 className="text-sm font-semibold text-ink">{p.title}</h3>
              <p className="mt-1 line-clamp-3 text-sm text-ink/75">{p.body}</p>
              <div className="mt-2 flex items-center gap-2 text-xs text-muted">
                <span className="flex items-center gap-1">
                  <User2 className="h-3 w-3" />
                  {p.author}
                </span>
                <span>·</span>
                <span>{p.createdAtLabel}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
