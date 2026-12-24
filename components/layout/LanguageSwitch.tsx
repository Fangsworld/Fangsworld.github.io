'use client';

import { useEffect } from 'react';
import { englishText } from '@/lib/english';
import styles from './Navigation.module.css';

const attributes = ['title', 'aria-label', 'placeholder', 'alt'];

// Preserve the original nodes so links, focus, and React event handlers survive.
function translatePage() {
  const originals = new Map<Text, string>();
  const labels = new Map<Element, Map<string, string>>();
  function visit(node: Node) {
    if (node instanceof Text) {
      const value = node.data;
      const translated = englishText(value.trim());
      if (translated !== value.trim()) {
        originals.set(node, value);
        node.data = value.replace(value.trim(), () => translated);
      }
      return;
    }
    if (!(node instanceof Element) || node.matches('script,style,textarea,code,pre,[translate=no],.comment-content,.comment-author,nextjs-portal')) return;
    for (const attr of attributes) {
      const value = node.getAttribute(attr);
      if (!value || englishText(value) === value) continue;
      if (!labels.has(node)) labels.set(node, new Map());
      labels.get(node)?.set(attr, value);
      node.setAttribute(attr, englishText(value));
    }
    node.childNodes.forEach(visit);
  }
  document.documentElement.lang = 'en';
  visit(document.body);
  if (document.querySelector('title')) visit(document.querySelector('title')!);
  const observer = new MutationObserver(records => {
    for (const change of records) {
      if (change.type === 'childList') change.addedNodes.forEach(visit);
      else visit(change.target);
    }
  });
  observer.observe(document.documentElement, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:attributes});
  return () => {
    observer.disconnect();
    document.documentElement.lang = 'zh-CN';
    for (const [node, value] of originals) {
      if (node.isConnected && node.data.trim() === englishText(value.trim())) node.data = value;
    }
    for (const [node, attrs] of labels) {
      for (const [attr, value] of attrs) if (node.isConnected && node.getAttribute(attr) === englishText(value)) node.setAttribute(attr, value);
    }
  };
}

export function LanguageSwitch({english, onChange}: {english:boolean; onChange:(value:boolean)=>void}) {
  useEffect(() => {
    try { onChange(localStorage.getItem('site-language') === 'en'); } catch {}
  }, [onChange]);
  useEffect(() => {
    if (english) return translatePage();
  }, [english]);
  return <button type="button" translate="no" className={styles.language}
    aria-label={english ? '切换到中文' : 'Switch to English'}
    onClick={() => {
      try { localStorage.setItem('site-language', english ? 'zh' : 'en'); } catch {}
      onChange(!english);
    }}>{english ? '中文' : 'EN'}</button>;
}
