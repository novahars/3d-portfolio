import useWorld, { GRID_CELL_SIZE, HALF_GRID_CELL_SIZE } from "../hooks/useWorld"
import { BvhPhysicsBody, PrototypeBox } from '@react-three/viverse'

export const InfiniteWorld = ({ ...props }) => {
    const gridposition = useWorld((state) => state.gridposition)
    const gridsize = useWorld((state) => state.gridsize)

    return (
        <group 
            {...props}
            position-x={(-gridsize.x / 2) * GRID_CELL_SIZE + HALF_GRID_CELL_SIZE} //center the grid
            position-y={-0.5}
            position-z={(-gridsize.y / 2) * GRID_CELL_SIZE + HALF_GRID_CELL_SIZE} //center the grid
        >
            {Array.from({ length: gridsize.x }, (_, i) => i).map((x) =>
                Array.from({ length: gridsize.y }, (_, j) => j).map((y) => {
                    const roomx = x + gridposition.x - Math.floor(gridsize.x / 2);
                    const roomy = y + gridposition.y - Math.floor(gridsize.y / 2);
                    return (
                        <group
                            key={`${roomx}-${roomy}`}
                            position={[
                                x * GRID_CELL_SIZE + gridposition.x * GRID_CELL_SIZE,
                                0,
                                y * GRID_CELL_SIZE + gridposition.y * GRID_CELL_SIZE,
                            ]}
                        >
                            <BvhPhysicsBody>
                                <PrototypeBox
                                    color="#ffffff"
                                    scale={[10, 0.5, 10]}
                                    position={[0, -2, 0]}
                                />
                            </BvhPhysicsBody>
                        </group>
                    )
                })
            )}

        </group>
    )
}