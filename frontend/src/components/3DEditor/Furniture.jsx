import React, { useRef, useState, useEffect } from 'react';
import { TransformControls, Outlines } from '@react-three/drei';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { debounce } from 'lodash';

const Furniture = ({ object, onUpdate, onSelect, isSelected, editMode, isLockedToFloor }) => {
  const ref = useRef();
  const transformRef = useRef();
  const [scene, setScene] = useState(null);
  const [loaderError, setLoaderError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isShiftPressed, setIsShiftPressed] = useState(false);
  const [isCtrlPressed, setIsCtrlPressed] = useState(false);

  // Нормалізація вектора
  const normalizeVector = (vec) => ({
    x: Number.isFinite(vec?.x) ? vec.x : 0,
    y: Number.isFinite(vec?.y) ? vec.y : 0,
    z: Number.isFinite(vec?.z) ? vec.z : 0,
  });

  // Округлення значень до інтервалів
  const snapValue = (value, interval) => Math.round(value / interval) * interval;

  const snapTransform = (position, rotation, scale) => {
    if (!isShiftPressed && !isCtrlPressed) return { position, rotation, scale };

    const snappedPosition = {
      x: snapValue(position.x, 0.5),
      y: isLockedToFloor ? 0 : snapValue(position.y, 0.5),
      z: snapValue(position.z, 0.5),
    };
    const snappedRotation = {
      x: snapValue(rotation.x, 0.2618), // 15°
      y: snapValue(rotation.y, 0.2618),
      z: snapValue(rotation.z, 0.2618),
    };
    const snappedScale = snapValue(scale, 0.1);

    return { position: snappedPosition, rotation: snappedRotation, scale: snappedScale };
  };

  // Дебаунсинг для onUpdate
  const debouncedUpdate = debounce((id, position, rotation, scale) => {
    console.log('Furniture: Debounced update', { id, position, rotation, scale });
    if (typeof onUpdate === 'function') {
      onUpdate(id, position, rotation, scale);
    }
  }, 500);

  // Відстеження клавіш Shift і Ctrl
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Shift') setIsShiftPressed(true);
      if (event.key === 'Control') setIsCtrlPressed(true);
    };
    const handleKeyUp = (event) => {
      if (event.key === 'Shift') setIsShiftPressed(false);
      if (event.key === 'Control') setIsCtrlPressed(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Завантаження моделі
  useEffect(() => {
    let isMounted = true;
    const loadGLB = async () => {
      try {
        const response = await fetch(object.furniture?.model_url);
        if (!response.ok) {
          throw new Error(`Network error: ${response.status} ${response.statusText}`);
        }
        const arrayBuffer = await response.arrayBuffer();

        const loader = new GLTFLoader();
        loader.parse(
          arrayBuffer,
          '',
          (gltf) => {
            if (isMounted) {
              gltf.scene.visible = true;
              gltf.scene.traverse((child) => {
                if (child.isMesh) {
                  child.visible = true;
                  child.castShadow = true;
                  child.receiveShadow = true;
                }
              });
              setScene(gltf.scene);
              setLoaderError(null);
              setIsLoading(false);
            }
          },
          (error) => {
            if (isMounted) {
              console.error('Furniture: GLTFLoader parse error:', object.furniture.model_url, error);
              setLoaderError(error);
              setIsLoading(false);
            }
          }
        );
      } catch (error) {
        if (isMounted) {
          console.error('Furniture: Failed to load GLB:', object.furniture?.model_url, error);
          setLoaderError(error);
          setIsLoading(false);
        }
      }
    };

    loadGLB();
    return () => {
      isMounted = false;
    };
  }, [object.furniture?.model_url]);

  // Ініціалізація позиції та обертання
  useEffect(() => {
    if (ref.current && scene) {
      const initialPosition = normalizeVector(object.position);
      const initialRotation = normalizeVector(object.rotation);
      ref.current.position.set(initialPosition.x, initialPosition.y, initialPosition.z);
      ref.current.rotation.set(initialRotation.x, initialRotation.y, initialRotation.z);
      ref.current.scale.set(object.scale || 1, object.scale || 1, object.scale || 1);
      console.log('Furniture: Initialized', {
        id: object.id,
        position: initialPosition,
        rotation: initialRotation,
        scale: object.scale,
      });
    }
  }, [scene, object.id, object.position, object.rotation, object.scale]);

  // Обробник вибору
  const handleClick = (e) => {
    e.stopPropagation();
    if (typeof onSelect === 'function') {
      console.log('Furniture: Handle click', { id: object.id, isSelected });
      onSelect(object.id);
    }
  };

  // Обробник змін TransformControls
  const handleTransformChange = () => {
    if (!ref.current || !transformRef.current) return;
    let newPosition = normalizeVector({
      x: ref.current.position.x,
      y: isLockedToFloor ? 0 : ref.current.position.y,
      z: ref.current.position.z,
    });
    const newRotation = normalizeVector({
      x: ref.current.rotation.x,
      y: ref.current.rotation.y,
      z: ref.current.rotation.z,
    });
    const newScale = Number.isFinite(ref.current.scale.x) ? ref.current.scale.x : 1;

    // Застосування інтервалів при утриманні Shift або Ctrl
    const { position: snappedPosition, rotation: snappedRotation, scale: snappedScale } = snapTransform(
      newPosition,
      newRotation,
      newScale
    );

    ref.current.position.set(snappedPosition.x, snappedPosition.y, snappedPosition.z);
    ref.current.rotation.set(snappedRotation.x, snappedRotation.y, snappedRotation.z);
    ref.current.scale.set(snappedScale, snappedScale, snappedScale);

    console.log('Furniture: Transform change', {
      id: object.id,
      position: snappedPosition,
      rotation: snappedRotation,
      scale: snappedScale,
    });
    debouncedUpdate(object.id, snappedPosition, snappedRotation, snappedScale);
  };

  // Обробник завершення перетягування
  const handleDraggingChanged = (event) => {
    if (!event.value) {
      handleTransformChange();
      debouncedUpdate.flush();
      console.log('Furniture: Dragging ended', { id: object.id });
    }
  };

  // Перевірка даних
  if (!object.furniture || !object.furniture.model_url) {
    console.error('Furniture: Invalid furniture data:', object);
    return null;
  }

  if (isLoading) {
    return null;
  }

  if (loaderError || !scene) {
    console.error('Furniture: Invalid or failed furniture data:', {
      object,
      hasModelUrl: !!object.furniture.model_url,
      loaderError: loaderError
        ? {
            message: loaderError.message || 'No error message',
            name: loaderError.name || 'No error name',
            stack: loaderError.stack || 'No stack trace',
          }
        : null,
    });
    return null;
  }

  return (
    <>
      <primitive
        ref={ref}
        object={scene}
        scale={[object.scale || 1, object.scale || 1, object.scale || 1]}
        onClick={typeof onSelect === 'function' ? handleClick : undefined}
      />
      {isSelected && typeof onUpdate === 'function' && (
        <>
          <Outlines
            objects={[scene]}
            thickness={5}
            color="black"
            opacity={1}
          />
          <TransformControls
            ref={transformRef}
            object={ref}
            mode={editMode === 'move' ? 'translate' : editMode === 'rotate' ? 'rotate' : 'scale'}
            enabledAxes={editMode === 'translate' && isLockedToFloor ? [true, false, true] : [true, true, true]}
            onObjectChange={handleTransformChange}
            onDraggingChanged={handleDraggingChanged}
          />
        </>
      )}
    </>
  );
};

export default Furniture;