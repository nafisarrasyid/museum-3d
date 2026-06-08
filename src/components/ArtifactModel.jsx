import React, { useRef, useMemo, Suspense, Component } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

/* ─── Error Boundary for GLTF loading ─── */
class GLTFErrorBoundary extends Component {
    state = { hasError: false }
    static getDerivedStateFromError() { return { hasError: true } }
    render() {
        if (this.state.hasError) return this.props.fallback
        return this.props.children
    }
}

/* ─── Material presets ─── */
function getArtifactMaterial(materialType, materialColor) {
    switch (materialType) {
        case 'jade':
            return { color: materialColor, roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.85 }
        case 'bronze':
            return { color: materialColor, roughness: 0.5, metalness: 0.7 }
        case 'gold':
            return { color: materialColor, roughness: 0.2, metalness: 0.9 }
        case 'porcelain':
            return { color: materialColor, roughness: 0.15, metalness: 0.05 }
        case 'stone':
            return { color: materialColor, roughness: 0.8, metalness: 0.05 }
        case 'marble':
            return { color: materialColor, roughness: 0.2, metalness: 0.05 }
        case 'crystal':
            return { color: materialColor, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.7 }
        case 'amber':
            return { color: materialColor, roughness: 0.1, metalness: 0.05, transparent: true, opacity: 0.75 }
        case 'metal':
            return { color: materialColor, roughness: 0.3, metalness: 0.85 }
        case 'wood':
            return { color: materialColor, roughness: 0.7, metalness: 0.05 }
        case 'paper':
            return { color: materialColor, roughness: 0.9, metalness: 0.0 }
        default:
            return { color: materialColor, roughness: 0.5, metalness: 0.3 }
    }
}

/* ─── Vase ─── */
function VaseModel({ matProps }) {
    const points = useMemo(() => {
        const pts = []
        for (let i = 0; i < 20; i++) {
            const t = i / 19
            const r = 0.3 + Math.sin(t * Math.PI) * 0.5 + Math.sin(t * Math.PI * 2) * 0.1
            pts.push(new THREE.Vector2(r, t * 3 - 1.5))
        }
        return pts
    }, [])

    return (
        <mesh>
            <latheGeometry args={[points, 32]} />
            <meshStandardMaterial {...matProps} />
        </mesh>
    )
}

/* ─── Vessel (Bronze Ding) ─── */
function VesselModel({ matProps }) {
    return (
        <group>
            {/* Bowl */}
            <mesh position={[0, 0.3, 0]}>
                <cylinderGeometry args={[0.8, 0.6, 1, 16]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {/* Rim */}
            <mesh position={[0, 0.85, 0]}>
                <torusGeometry args={[0.8, 0.06, 8, 24]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {/* Handles */}
            {[-1, 1].map((s, i) => (
                <mesh key={i} position={[s * 0.85, 0.7, 0]} rotation={[0, 0, s * 0.3]}>
                    <torusGeometry args={[0.2, 0.04, 8, 12]} />
                    <meshStandardMaterial {...matProps} />
                </mesh>
            ))}
            {/* Legs */}
            {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((angle, i) => (
                <mesh key={i} position={[Math.sin(angle) * 0.4, -0.35, Math.cos(angle) * 0.4]}>
                    <coneGeometry args={[0.1, 0.7, 8]} />
                    <meshStandardMaterial {...matProps} />
                </mesh>
            ))}
        </group>
    )
}

/* ─── Cabbage (Jade) ─── */
function CabbageModel({ matProps }) {
    return (
        <group>
            <mesh position={[0, 0.2, 0]}>
                <sphereGeometry args={[0.7, 16, 12]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {[0, 0.5, 1, 1.5, 2, 2.5].map((r, i) => (
                <mesh
                    key={i}
                    position={[Math.sin(r * 2.5) * 0.2, 0.5 + i * 0.12, Math.cos(r * 2.5) * 0.2]}
                    rotation={[0.3 + i * 0.15, r, 0.2 * (i % 2 === 0 ? 1 : -1)]}
                >
                    <sphereGeometry args={[0.4 - i * 0.04, 12, 8]} />
                    <meshStandardMaterial
                        color={i < 3 ? '#5a9a5c' : '#a8d4a0'}
                        roughness={0.25}
                        metalness={0.1}
                        transparent
                        opacity={0.8}
                    />
                </mesh>
            ))}
        </group>
    )
}

/* ─── Scroll ─── */
function ScrollModel({ matProps }) {
    return (
        <group>
            <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.15, 0.15, 2, 16]} />
                <meshStandardMaterial color="#8B4513" roughness={0.7} metalness={0.05} />
            </mesh>
            <mesh position={[0, -0.5, 0.05]}>
                <boxGeometry args={[1.8, 1, 0.02]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            <mesh position={[0, -1, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.12, 0.12, 1.9, 16]} />
                <meshStandardMaterial color="#8B4513" roughness={0.7} metalness={0.05} />
            </mesh>
        </group>
    )
}

/* ─── Crown ─── */
function CrownModel({ matProps }) {
    return (
        <group>
            <mesh position={[0, 0, 0]}>
                <cylinderGeometry args={[0.7, 0.8, 0.5, 24]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {Array.from({ length: 8 }).map((_, i) => {
                const angle = (i / 8) * Math.PI * 2
                return (
                    <mesh key={i} position={[Math.sin(angle) * 0.65, 0.55, Math.cos(angle) * 0.65]}>
                        <coneGeometry args={[0.08, 0.5, 6]} />
                        <meshStandardMaterial {...matProps} />
                    </mesh>
                )
            })}
            <mesh position={[0, 0.1, 0]}>
                <torusGeometry args={[0.72, 0.05, 8, 24]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
        </group>
    )
}

/* ─── Disc (Jade Bi) ─── */
function DiscModel({ matProps }) {
    return (
        <group rotation={[0.3, 0, 0]}>
            <mesh>
                <torusGeometry args={[0.8, 0.25, 16, 32]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
        </group>
    )
}

/* ─── Skull (Dinosaur) ─── */
function SkullModel({ matProps }) {
    return (
        <group>
            <mesh position={[0, 0.2, 0]}>
                <sphereGeometry args={[0.7, 16, 12]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            <mesh position={[0.5, 0, 0.2]}>
                <boxGeometry args={[0.8, 0.4, 0.6]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            <mesh position={[0.3, -0.25, 0.2]}>
                <boxGeometry args={[0.9, 0.15, 0.55]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
        </group>
    )
}

/* ─── Ammonite ─── */
function AmmoniteModel({ matProps }) {
    const points = useMemo(() => {
        const pts = []
        for (let t = 0; t < Math.PI * 6; t += 0.2) {
            const r = 0.1 + t * 0.08
            pts.push(new THREE.Vector3(Math.cos(t) * r, Math.sin(t) * r, 0))
        }
        return pts
    }, [])

    return (
        <group>
            <mesh>
                <torusGeometry args={[0.7, 0.2, 12, 32]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            <mesh position={[0.7, 0, 0]}>
                <sphereGeometry args={[0.22, 12, 8]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
        </group>
    )
}

/* ─── Crystal ─── */
function CrystalModel({ matProps }) {
    return (
        <group>
            {/* Base rock */}
            <mesh position={[0, -0.3, 0]}>
                <dodecahedronGeometry args={[0.7, 0]} />
                <meshStandardMaterial color="#4a4a4a" roughness={0.9} metalness={0.1} />
            </mesh>
            {/* Crystals */}
            {[
                [0, 0.4, 0, 0.8, 0],
                [-0.3, 0.2, 0.2, 0.5, 0.3],
                [0.3, 0.3, -0.1, 0.6, -0.2],
                [-0.15, 0.3, -0.3, 0.4, 0.4],
                [0.2, 0.1, 0.3, 0.35, -0.3],
            ].map(([x, y, z, h, rot], i) => (
                <mesh key={i} position={[x, y, z]} rotation={[rot, 0, rot * 0.5]}>
                    <coneGeometry args={[0.1, h, 6]} />
                    <meshStandardMaterial {...matProps} />
                </mesh>
            ))}
        </group>
    )
}

/* ─── Meteorite ─── */
function MeteoriteModel({ matProps }) {
    return (
        <mesh>
            <dodecahedronGeometry args={[0.8, 1]} />
            <meshStandardMaterial {...matProps} />
        </mesh>
    )
}

/* ─── Trilobite ─── */
function TrilobiteModel({ matProps }) {
    return (
        <group rotation={[Math.PI / 6, 0, 0]}>
            {/* Body segments */}
            {Array.from({ length: 7 }).map((_, i) => (
                <mesh key={i} position={[0, -i * 0.18 + 0.5, 0]}>
                    <boxGeometry args={[0.6 - i * 0.04, 0.12, 0.4 - i * 0.02]} />
                    <meshStandardMaterial {...matProps} />
                </mesh>
            ))}
            {/* Head */}
            <mesh position={[0, 0.7, 0]}>
                <sphereGeometry args={[0.35, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
        </group>
    )
}

/* ─── Amber ─── */
function AmberModel({ matProps }) {
    return (
        <group>
            <mesh>
                <dodecahedronGeometry args={[0.7, 0]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {/* Tiny insect inside */}
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[0.15, 0.05, 0.3]} />
                <meshStandardMaterial color="#2d1f0a" roughness={0.5} />
            </mesh>
        </group>
    )
}

/* ─── Violin ─── */
function ViolinModel({ matProps }) {
    return (
        <group rotation={[0, 0, 0.2]}>
            {/* Body */}
            <mesh position={[0, -0.3, 0]}>
                <sphereGeometry args={[0.45, 16, 12]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            <mesh position={[0, 0.3, 0]}>
                <sphereGeometry args={[0.35, 16, 12]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {/* Neck */}
            <mesh position={[0, 1, 0]}>
                <boxGeometry args={[0.12, 1, 0.08]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {/* Scroll */}
            <mesh position={[0, 1.55, 0]}>
                <sphereGeometry args={[0.1, 8, 8]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {/* Strings */}
            {[-0.04, -0.013, 0.013, 0.04].map((x, i) => (
                <mesh key={i} position={[x, 0.4, 0.06]}>
                    <boxGeometry args={[0.005, 1.6, 0.005]} />
                    <meshStandardMaterial color="#d4a04a" metalness={0.9} roughness={0.1} />
                </mesh>
            ))}
        </group>
    )
}

/* ─── Armor ─── */
function ArmorModel({ matProps }) {
    return (
        <group>
            {/* Torso */}
            <mesh position={[0, 0.3, 0]}>
                <cylinderGeometry args={[0.4, 0.5, 1, 12]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {/* Helmet */}
            <mesh position={[0, 1.1, 0]}>
                <sphereGeometry args={[0.3, 16, 12]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {/* Visor */}
            <mesh position={[0, 1, 0.25]}>
                <boxGeometry args={[0.25, 0.12, 0.1]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {/* Shoulders */}
            {[-0.55, 0.55].map((x, i) => (
                <mesh key={i} position={[x, 0.7, 0]}>
                    <sphereGeometry args={[0.2, 12, 8]} />
                    <meshStandardMaterial {...matProps} />
                </mesh>
            ))}
            {/* Skirt */}
            <mesh position={[0, -0.35, 0]}>
                <coneGeometry args={[0.55, 0.7, 12]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
        </group>
    )
}

/* ─── Painting (Frame) ─── */
function PaintingModel({ matProps }) {
    return (
        <group>
            {/* Frame */}
            <mesh position={[0, 0, -0.05]}>
                <boxGeometry args={[1.6, 1.2, 0.1]} />
                <meshStandardMaterial color="#8B6914" roughness={0.5} metalness={0.6} />
            </mesh>
            {/* Canvas */}
            <mesh position={[0, 0, 0.01]}>
                <boxGeometry args={[1.35, 0.95, 0.02]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {/* Landscape elements on canvas */}
            <mesh position={[0, -0.15, 0.03]}>
                <boxGeometry args={[1.3, 0.3, 0.01]} />
                <meshStandardMaterial color="#3a5f3a" roughness={0.9} />
            </mesh>
            <mesh position={[0, 0.15, 0.03]}>
                <boxGeometry args={[1.3, 0.5, 0.01]} />
                <meshStandardMaterial color="#6a8fba" roughness={0.9} />
            </mesh>
        </group>
    )
}

/* ─── Sculpture ─── */
function SculptureModel({ matProps }) {
    return (
        <group>
            {/* Base */}
            <mesh position={[0, -0.8, 0]}>
                <boxGeometry args={[0.6, 0.3, 0.6]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {/* Torso */}
            <mesh position={[0, 0, 0]}>
                <cylinderGeometry args={[0.25, 0.3, 1, 12]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {/* Head */}
            <mesh position={[0, 0.7, 0]}>
                <sphereGeometry args={[0.2, 16, 12]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {/* Arms */}
            {[-0.35, 0.35].map((x, i) => (
                <mesh key={i} position={[x, 0.2, 0]} rotation={[0, 0, x > 0 ? -0.5 : 0.5]}>
                    <cylinderGeometry args={[0.07, 0.06, 0.6, 8]} />
                    <meshStandardMaterial {...matProps} />
                </mesh>
            ))}
        </group>
    )
}

/* ─── Sword ─── */
function SwordModel({ matProps }) {
    return (
        <group rotation={[0, 0, 0.4]}>
            {/* Blade */}
            <mesh position={[0, 0.4, 0]}>
                <boxGeometry args={[0.06, 1.4, 0.015]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {/* Tip */}
            <mesh position={[0, 1.15, 0]}>
                <coneGeometry args={[0.03, 0.15, 4]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {/* Guard */}
            <mesh position={[0, -0.3, 0]}>
                <boxGeometry args={[0.35, 0.06, 0.06]} />
                <meshStandardMaterial color="#d4a04a" metalness={0.8} roughness={0.2} />
            </mesh>
            {/* Handle */}
            <mesh position={[0, -0.6, 0]}>
                <cylinderGeometry args={[0.04, 0.04, 0.5, 8]} />
                <meshStandardMaterial color="#4a3520" roughness={0.8} metalness={0.1} />
            </mesh>
            {/* Pommel */}
            <mesh position={[0, -0.88, 0]}>
                <sphereGeometry args={[0.06, 8, 8]} />
                <meshStandardMaterial color="#d4a04a" metalness={0.8} roughness={0.2} />
            </mesh>
        </group>
    )
}

/* ─── Harp ─── */
function HarpModel({ matProps }) {
    return (
        <group>
            {/* Column */}
            <mesh position={[-0.4, 0.3, 0]}>
                <cylinderGeometry args={[0.06, 0.08, 1.8, 8]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {/* Neck (curved top) */}
            <mesh position={[0, 1.2, 0]} rotation={[0, 0, -0.5]}>
                <boxGeometry args={[1, 0.08, 0.08]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {/* Soundboard */}
            <mesh position={[0.2, -0.1, 0]} rotation={[0, 0, 0.15]}>
                <boxGeometry args={[0.3, 1.2, 0.06]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
            {/* Strings */}
            {Array.from({ length: 8 }).map((_, i) => {
                const x = -0.3 + i * 0.07
                const h = 1.0 - i * 0.08
                return (
                    <mesh key={i} position={[x, 0.1 + h / 2, 0]}>
                        <boxGeometry args={[0.005, h, 0.005]} />
                        <meshStandardMaterial color="#d4a04a" metalness={0.9} roughness={0.1} />
                    </mesh>
                )
            })}
            {/* Base */}
            <mesh position={[0, -0.65, 0]}>
                <boxGeometry args={[0.8, 0.1, 0.3]} />
                <meshStandardMaterial {...matProps} />
            </mesh>
        </group>
    )
}

/* ─── Generic fallback ─── */
function GenericModel({ matProps }) {
    return (
        <mesh>
            <dodecahedronGeometry args={[0.7, 0]} />
            <meshStandardMaterial {...matProps} />
        </mesh>
    )
}

/* ─── Geometry Router ─── */
const geometryMap = {
    vase: VaseModel,
    vessel: VesselModel,
    cabbage: CabbageModel,
    scroll: ScrollModel,
    crown: CrownModel,
    disc: DiscModel,
    skull: SkullModel,
    ammonite: AmmoniteModel,
    crystal: CrystalModel,
    meteorite: MeteoriteModel,
    trilobite: TrilobiteModel,
    amber: AmberModel,
    violin: ViolinModel,
    armor: ArmorModel,
    painting: PaintingModel,
    sculpture: SculptureModel,
    sword: SwordModel,
    harp: HarpModel,
}

/* ─── GLTF Model Loader ─── */
function GLTFModelInner({ modelPath }) {
    const { scene } = useGLTF(modelPath)
    const clonedScene = useMemo(() => {
        const clone = scene.clone(true)
        // Traverse and clone materials so each instance is independent
        clone.traverse((child) => {
            if (child.isMesh && child.material) {
                child.material = child.material.clone()
            }
        })
        // Center the model
        const box = new THREE.Box3().setFromObject(clone)
        const center = box.getCenter(new THREE.Vector3())
        const size = box.getSize(new THREE.Vector3())
        const maxDim = Math.max(size.x, size.y, size.z)
        const targetScale = 2 / maxDim // normalize to ~2 units
        clone.scale.setScalar(targetScale)
        clone.position.sub(center.multiplyScalar(targetScale))
        return clone
    }, [scene])

    return <primitive object={clonedScene} />
}

/* ─── Main Export ─── */
export default function ArtifactModel({ artifact, autoRotate = true, scale = 1 }) {
    const group = useRef()
    const matProps = useMemo(
        () => getArtifactMaterial(artifact.materialType, artifact.materialColor),
        [artifact.materialType, artifact.materialColor]
    )

    useFrame((state) => {
        if (autoRotate && group.current) {
            // Oscillate within ~180° (front-facing only) using sine wave
            group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * (Math.PI / 2)
        }
    })

    const GeometryComponent = geometryMap[artifact.geometryType] || GenericModel
    const hasGLTF = !!artifact.modelPath

    return (
        <group ref={group} scale={scale}>
            {hasGLTF ? (
                <GLTFErrorBoundary fallback={null}>
                    <Suspense fallback={null}>
                        <GLTFModelInner modelPath={artifact.modelPath} />
                    </Suspense>
                </GLTFErrorBoundary>
            ) : (
                <GeometryComponent matProps={matProps} />
            )}
        </group>
    )
}
