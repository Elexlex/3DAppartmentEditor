import React, { useState, useEffect } from 'react';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { Text } from '@react-three/drei';
import { MeshStandardMaterial } from 'three';

const Room = ({ layoutUrl, wallColor = '#808080' }) => {
  const [scene, setScene] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('Room: Received layoutUrl:', layoutUrl);
    console.log('Room: wallColor:', wallColor);
    if (!layoutUrl) {
      console.error('No layout URL provided');
      setError('Макет квартири не вибрано. Будь ласка, виберіть макет у налаштуваннях проєкту.');
      return;
    }

    const loadGLB = async () => {
      try {
        console.log('Loading layout:', layoutUrl);
        const gltf = await new Promise((resolve, reject) => {
          new GLTFLoader().load(
            layoutUrl,
            resolve,
            undefined,
            (err) => reject(err)
          );
        });
        console.log('Loaded layout:', gltf);
        gltf.scene.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            // Перевіряємо наявність матеріалу
            if (!child.material || !child.material.isMaterial) {
              console.log('Applying default grey material to mesh:', child.name);
              child.material = new MeshStandardMaterial({
                color: wallColor || '#808080',
                roughness: 0.7,
                metalness: 0.2,
              });
            } else {
              console.log('Cloning and updating material for mesh:', child.name);
              // Клонуємо матеріал
              child.material = child.material.clone();
              // Видаляємо текстуру, якщо вона є
              if (child.material.map) {
                console.log('Removing texture map from material:', child.name);
                child.material.map = null;
              }
              // Встановлюємо колір
              child.material.color.set(wallColor || '#808080');
              console.log('Set material color to:', wallColor, 'for mesh:', child.name);
            }
            // Примусове оновлення матеріалу
            child.material.needsUpdate = true;
          }
        });
        // Примусове оновлення сцени
        gltf.scene.needsUpdate = true;
        setScene(gltf.scene);
        setError(null);
      } catch (err) {
        console.error('Error loading layout:', err);
        setError(`Помилка завантаження макета: ${err.message}`);
      }
    };

    loadGLB();
  }, [layoutUrl, wallColor]);

  if (error) {
    console.error('Room error:', error);
    return (
      <group>
        <Text
          position={[0, 1, 0]}
          fontSize={0.2}
          color="red"
          anchorX="center"
          anchorY="middle"
        >
          {error}
        </Text>
      </group>
    );
  }

  if (!scene) {
    console.log('Room: Scene not loaded yet');
    return <group />;
  }

  return <primitive object={scene} />;
};

export default Room;