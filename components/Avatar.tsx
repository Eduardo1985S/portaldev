'use client';

import React, { useState } from 'react';

/** Avatar com foto (ex.: GitHub) e fallback para a inicial do nome. */
export default function Avatar({ src, name, className = 'size-10 text-sm' }: {
  src?: string | null; name: string; className?: string;
}) {
  const [broken, setBroken] = useState(false);
  if (src && !broken) {
    return (
      <img
        src={src}
        alt={name}
        onError={() => setBroken(true)}
        className={`${className} rounded-full object-cover shrink-0`}
      />
    );
  }
  return (
    <span className={`${className} rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shrink-0`}>
      {(name || 'M').charAt(0).toUpperCase()}
    </span>
  );
}
