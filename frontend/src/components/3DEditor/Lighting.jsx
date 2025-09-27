import React from 'react';

const Lighting = () => {
  return (
    <>
      <ambientLight intensity={1} />
      <pointLight
        position={[0, 5, 0]}
        intensity={5}
        distance={20}
        castShadow
      />
      <directionalLight
        position={[10, 10, 10]}
        intensity={2}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
    </>
  );
};

export default Lighting;