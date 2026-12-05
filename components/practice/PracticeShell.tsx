'use client';

import type { ReactNode } from 'react';
import type { SceneId } from '../../data/types';
import { SceneArt } from '../art/SceneArt';
import { TopBar } from '../ui/TopBar';

interface Props {
  title: string;
  titleJp: string;
  backLabel: string;
  onBack: () => void;
  scene?: SceneId;
  children: ReactNode;
  className?: string;
}

/** Khung chung cho màn Luyện tập và Gói từ: nền cảnh mờ, thanh HUD và vùng nội dung cuộn được. */
export function PracticeShell({ title, titleJp, backLabel, onBack, scene = 'engawa', children, className }: Props) {
  return (
    <div className={['practice', className].filter(Boolean).join(' ')}>
      <div className="journal-bg" aria-hidden>
        <SceneArt scene={scene} />
      </div>
      <div className="journal-wash" aria-hidden />
      <TopBar title={title} titleJp={titleJp} onBack={onBack} backLabel={backLabel} compact />
      <main className="pr-main">{children}</main>
    </div>
  );
}
