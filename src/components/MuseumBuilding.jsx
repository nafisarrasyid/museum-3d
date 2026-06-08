import React, { useRef, useMemo, Suspense } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

/* ─── Southern Branch: Loaded from GLTF model ─── */
function PalaceModel() {
    const { scene } = useGLTF('/3D/museum/museum.gltf')
    const clonedScene = useMemo(() => {
        const clone = scene.clone(true)
        clone.traverse((child) => {
            if (child.isMesh && child.material) {
                child.material = child.material.clone()
            }
        })
        const box = new THREE.Box3().setFromObject(clone)
        const center = box.getCenter(new THREE.Vector3())
        const size = box.getSize(new THREE.Vector3())
        const maxDim = Math.max(size.x, size.y, size.z)
        const targetScale = 4 / maxDim
        clone.scale.setScalar(targetScale)
        clone.position.sub(center.multiplyScalar(targetScale))
        return clone
    }, [scene])

    return <primitive object={clonedScene} />
}

function PalaceFallback({ color = '#c8876b' }) {
    return (
        <group position={[0, 0, 0]}>
            <mesh position={[0, 0.8, 0]}>
                <boxGeometry args={[4, 1.6, 2.5]} />
                <meshStandardMaterial color="#8B7355" roughness={0.6} metalness={0.2} />
            </mesh>
            <mesh position={[0, 2, 0]}>
                <boxGeometry args={[5, 0.15, 3.2]} />
                <meshStandardMaterial color={color} metalness={0.6} roughness={0.3} />
            </mesh>
            <mesh position={[0, 2.3, 0]}>
                <boxGeometry args={[3.5, 0.8, 2]} />
                <meshStandardMaterial color="#7a634a" roughness={0.6} metalness={0.2} />
            </mesh>
            <mesh position={[0, 3, 0]}>
                <boxGeometry args={[4.2, 0.15, 2.7]} />
                <meshStandardMaterial color={color} metalness={0.6} roughness={0.3} />
            </mesh>
        </group>
    )
}

function PalaceBuilding({ color = '#c8876b' }) {
    const group = useRef()
    useFrame((state) => {
        group.current.rotation.y = state.clock.elapsedTime * 0.15
    })

    return (
        <group ref={group} position={[0, 0.5, 0]}>
            <Suspense fallback={<PalaceFallback color={color} />}>
                <PalaceModel />
            </Suspense>
        </group>
    )
}

/* ─── Yunlin Puppet Museum: Loaded from GLTF model ─── */
function PuppetModel({ color = '#c0392b' }) {
    const { scene } = useGLTF('/3D/museum 2_all/musuem 2.gltf')
    const clonedScene = useMemo(() => {
        const clone = scene.clone(true)
        clone.traverse((child) => {
            if (child.isMesh) {
                child.castShadow = true
                child.receiveShadow = true
            }
        })
        const box = new THREE.Box3().setFromObject(clone)
        const center = box.getCenter(new THREE.Vector3())
        const size = box.getSize(new THREE.Vector3())
        const maxDim = Math.max(size.x, size.y, size.z)
        const targetScale = 4 / maxDim
        clone.scale.setScalar(targetScale)
        clone.position.sub(center.multiplyScalar(targetScale))
        return clone
    }, [scene])

    return <primitive object={clonedScene} />
}

function PuppetBuilding({ color = '#c0392b' }) {
    const group = useRef()
    useFrame((state) => {
        group.current.rotation.y = state.clock.elapsedTime * 0.15
    })

    return (
        <group ref={group} position={[0, 0.5, 0]}>
            <Suspense fallback={null}>
                <PuppetModel color={color} />
            </Suspense>
        </group>
    )
}


/* ─── Main Export ─── */
export default function MuseumBuilding({ museumId, color }) {
    switch (museumId) {
        case 'southern-palace':
            return <PalaceBuilding color={color} />
        case 'yunlin-puppet':
            return <PuppetBuilding color={color} />
        default:
            return <PalaceBuilding color={color} />
    }
}
