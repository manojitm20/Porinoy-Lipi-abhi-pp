import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import {
  ANIMATION_CLASS_MAP,
  ASSET_BY_KEY,
  type AnimationPreset,
} from '../data/assetRegistry';

export interface CustomAssetMeta {
  version: number;
  animationPreset: AnimationPreset;
  bgRemoved: boolean;
  bgMode: string;
  tolerance: number;
  updatedAt: string;
}

interface AssetsContextValue {
  customAssets: Record<string, CustomAssetMeta>;
  loading: boolean;
  getAssetUrl: (key: string, fallbackUrl: string) => string;
  getCustomAssetUrl: (key: string) => string | null;
  getAnimationClass: (key: string, defaultClass: string) => string;
  getAnimationPreset: (key: string) => AnimationPreset;
  refreshAssets: () => Promise<void>;
}

const AssetsContext = createContext<AssetsContextValue>({
  customAssets: {},
  loading: false,
  getAssetUrl: (_key, fallbackUrl) => fallbackUrl,
  getCustomAssetUrl: () => null,
  getAnimationClass: (_key, defaultClass) => defaultClass,
  getAnimationPreset: (key) => ASSET_BY_KEY[key]?.defaultAnimation ?? 'none',
  refreshAssets: async () => {},
});

export const AssetsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [customAssets, setCustomAssets] = useState<Record<string, CustomAssetMeta>>({});
  const [loading, setLoading] = useState(true);

  const refreshAssets = useCallback(async () => {
    try {
      const res = await fetch('/api/assets', { cache: 'no-store' });
      if (!res.ok) return;
      const json = (await res.json()) as { assets?: Record<string, CustomAssetMeta> };
      if (json.assets && typeof json.assets === 'object') {
        setCustomAssets(json.assets);
      }
    } catch (err) {
      console.warn('Could not load custom assets registry:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAssets();
  }, [refreshAssets]);

  // Listen for live Firestore customAssets changes so updates from any device propagate cleanly
  useEffect(() => {
    try {
      const unsubscribe = onSnapshot(
        collection(db, 'customAssets'),
        () => {
          refreshAssets();
        },
        (error) => {
          console.warn('Firestore customAssets listener error:', error);
        },
      );
      return () => unsubscribe();
    } catch {
      return undefined;
    }
  }, [refreshAssets]);

  const getCustomAssetUrl = useCallback(
    (key: string): string | null => {
      const meta = customAssets[key];
      if (!meta) return null;
      return `/api/assets/${encodeURIComponent(key)}?v=${meta.version}`;
    },
    [customAssets],
  );

  const getAssetUrl = useCallback(
    (key: string, fallbackUrl: string): string => {
      const custom = getCustomAssetUrl(key);
      return custom || fallbackUrl;
    },
    [getCustomAssetUrl],
  );

  const getAnimationPreset = useCallback(
    (key: string): AnimationPreset => {
      const meta = customAssets[key];
      if (meta?.animationPreset && meta.animationPreset in ANIMATION_CLASS_MAP) {
        return meta.animationPreset;
      }
      return ASSET_BY_KEY[key]?.defaultAnimation ?? 'none';
    },
    [customAssets],
  );

  const getAnimationClass = useCallback(
    (key: string, defaultClass: string): string => {
      const meta = customAssets[key];
      if (!meta) return defaultClass;
      return ANIMATION_CLASS_MAP[meta.animationPreset] ?? defaultClass;
    },
    [customAssets],
  );

  return (
    <AssetsContext.Provider
      value={{
        customAssets,
        loading,
        getAssetUrl,
        getCustomAssetUrl,
        getAnimationClass,
        getAnimationPreset,
        refreshAssets,
      }}
    >
      {children}
    </AssetsContext.Provider>
  );
};

export function useAssets() {
  return useContext(AssetsContext);
}
