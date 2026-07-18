import { useState, useEffect } from 'react';

export type UnitSystem = 'us' | 'metric';

export function useUnitPreference() {
  const [unitSystem, setUnitSystem] = useState<UnitSystem>(
    () => (localStorage.getItem('unitSystem') as UnitSystem) || 'us'
  );

  useEffect(() => {
    localStorage.setItem('unitSystem', unitSystem);
  }, [unitSystem]);

  const toggleUnits = () => setUnitSystem((v) => (v === 'us' ? 'metric' : 'us'));

  return { unitSystem, toggleUnits };
}
