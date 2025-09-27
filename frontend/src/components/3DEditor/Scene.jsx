import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Room from './Room';
import Furniture from './Furniture';
import Lighting from './Lighting';

const Scene = ({ objects, onUpdate, onSelect, selectedObject, editMode, project, wallColor, isLockedToFloor, mode }) => {
  return (
    <Canvas
      camera={{ position: [0, 5, 10], fov: 60 }}
      style={{ width: '100vw', height: '100vh' }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Lighting />
      <Room layoutUrl={project?.layout_model_url} wallColor={wallColor} />
      {objects.map((obj) => (
        <Furniture
          key={obj.id}
          object={obj}
          onUpdate={mode === 'edit' ? onUpdate : undefined}
          onSelect={mode === 'edit' ? onSelect : undefined}
          isSelected={mode === 'edit' && selectedObject === obj.id}
          editMode={editMode}
          isLockedToFloor={mode === 'edit' && selectedObject === obj.id ? isLockedToFloor : false}
        />
      ))}
      <OrbitControls
        mouseButtons={{
          LEFT: null,
          MIDDLE: 2,
          RIGHT: 0,
        }}
        enableZoom={true}
      />
    </Canvas>
  );
};

export default Scene;