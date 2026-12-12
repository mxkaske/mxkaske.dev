"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

// TODO: use dynamicIO to fetch the views number

export function ViewsNumber() {
  const [value, setValue] = useState<number>();
  const params = useParams<{ slug: string }>();

  useEffect(() => {
    if (!params.slug) return;

    fetch(`/api/views?slug=${params.slug}`)
      .then((res) => (res.ok ? res.text() : Promise.reject(res.status)))
      .then((res) => {
        const parsed = parseInt(res, 10);
        setValue(Number.isFinite(parsed) ? parsed : 0);
      })
      .catch(() => setValue(0));
  }, [params.slug]);

  return (
    <span>
      {value === undefined ? "…" : new Intl.NumberFormat().format(value)} views
    </span>
  );
}
