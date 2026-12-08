import React from 'react';
import {
  Atom,
  Binary,
  Boxes,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  HardDrive,
  Layers,
  Network,
  Palette,
  Server,
  Sparkles,
  Terminal,
  Wind,
} from 'lucide-react';

interface SkillIconProps {
  iconKey: string;
  className?: string;
}

const ICON_COLOR_MAP: Record<string, string> = {
  c: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
  cpp: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  javascript: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  sql: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  html: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  css: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  tailwind: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
  react: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
  node: 'text-green-400 bg-green-500/10 border-green-500/20',
  express: 'text-slate-300 bg-slate-500/10 border-slate-500/20',
  mongodb: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  git: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  github: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  vscode: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  antigravity: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  dsa: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  oop: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  dbms: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  networks: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
};

export const SkillIcon: React.FC<SkillIconProps> = ({ iconKey, className = 'w-5 h-5' }) => {
  const badgeStyle =
    ICON_COLOR_MAP[iconKey] ?? 'text-blue-400 bg-blue-500/10 border-blue-500/20';

  const renderGlyph = () => {
    switch (iconKey) {
      case 'c':
        return <span className="font-mono font-bold text-sm leading-none">C</span>;
      case 'cpp':
        return <span className="font-mono font-bold text-xs leading-none">C++</span>;
      case 'javascript':
        return <Braces className={className} />;
      case 'sql':
        return <Database className={className} />;
      case 'html':
        return <FileCode2 className={className} />;
      case 'css':
        return <Palette className={className} />;
      case 'tailwind':
        return <Wind className={className} />;
      case 'react':
        return <Atom className={className} />;
      case 'node':
        return <Server className={className} />;
      case 'express':
        return <Layers className={className} />;
      case 'mongodb':
        return <HardDrive className={className} />;
      case 'git':
        return <GitBranch className={className} />;
      case 'github':
        return <Github className={className} />;
      case 'vscode':
        return <Code2 className={className} />;
      case 'antigravity':
        return <Sparkles className={className} />;
      case 'dsa':
        return <Binary className={className} />;
      case 'oop':
        return <Boxes className={className} />;
      case 'dbms':
        return <Cpu className={className} />;
      case 'networks':
        return <Network className={className} />;
      case 'terminal':
        return <Terminal className={className} />;
      default:
        return <Globe className={className} />;
    }
  };

  return (
    <span
      className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border shrink-0 ${badgeStyle}`}
      aria-hidden="true"
    >
      {renderGlyph()}
    </span>
  );
};
