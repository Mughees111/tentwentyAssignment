import React, { memo, useState, useMemo, useCallback, useEffect } from 'react'
import {
    View,
    StyleSheet,
    ActivityIndicator,
    InteractionManager,
    TouchableOpacity,
    FlatList
} from 'react-native'
import { colors } from '../../theme/colors'

type SeatStatus = 'selected' | 'unavailable' | 'vip' | 'regular'

const getWidthHeight = (screenType: string, seatType: string) => {
    if (screenType == 'big') {
        if (seatType == 'upper') {
            return {
                width: 9,
                height: 6
            }
        }
        else return {
            width: 5,
            height: 3
        }
    }
    else {
        if (seatType == 'upper') {
            return {
                width: 5,
                height: 3
            }
        }
        else return {
            width: 3,
            height: 1
        }
    }
}

interface Seat {
    id: string
    status: SeatStatus
}

type SeatRow = Array<Seat | null>

const COLORS: Record<SeatStatus, string> = {
    selected: '#CD9D0F',
    unavailable: '#A6A6A6',
    vip: '#564CA3',
    regular: '#61C3F2',
}

const seatIdCounter = { current: 1 }
const seat = (status: SeatStatus): Seat => ({
    id: `seat-${seatIdCounter.current++}`,
    status,
})

const _ = null

// YOUR ORIGINAL generateLayout FUNCTION
const generateLayout = () => {
    const leftRows: SeatRow[] = []

    // Reset counter for consistent IDs
    seatIdCounter.current = 1

    // LEFT BLOCK
    leftRows.push([_, _, _, seat('regular'), seat('regular')])
    leftRows.push(
        [_, seat('regular'), seat('regular'), seat('regular'), seat('regular')],
        [_, seat('regular'), seat('vip'), seat('regular'), seat('regular')],
        [_, seat('regular'), seat('regular'), seat('regular'), seat('regular')],
    )

    for (let i = 0; i < 10; i++) {
        leftRows.push([
            seat('vip'),
            seat('regular'),
            seat('regular'),
            seat('regular'),
            seat('regular'),
        ])
    }

    leftRows.push([_, seat('vip'), seat('vip'), seat('selected'), _])

    // CENTER BLOCK
    const centerRows: SeatRow[] = []

    for (let i = 0; i < 14; i++) {
        centerRows.push(
            Array.from({ length: 14 }).map(() => seat('regular'))
        )
    }

    centerRows.push([
        _, seat('regular'), seat('regular'), seat('regular'), seat('regular'),
        _, _, _,
        seat('regular'), seat('regular'), seat('regular'), seat('regular'),
        _, _,
    ])

    // RIGHT BLOCK
    const rightRows: SeatRow[] = []

    rightRows.push([seat('regular'), seat('regular'), _, _, _])
    rightRows.push(
        [seat('regular'), seat('regular'), seat('regular'), seat('regular')],
        [seat('regular'), seat('vip'), seat('regular'), seat('regular')],
        [seat('regular'), seat('regular'), seat('regular'), seat('regular')],
    )

    for (let i = 0; i < 10; i++) {
        rightRows.push([
            seat('regular'),
            seat('regular'),
            seat('regular'),
            seat('regular'),
            seat('regular'),
        ])
    }

    rightRows.push([_, seat('vip'), seat('vip'), seat('vip'), _])

    return { leftRows, centerRows, rightRows }
}

// Phase 1: Immediate visible rows only
const generateLayoutInChunks = () => {
    // Reset counter
    seatIdCounter.current = 1

    const leftRows: SeatRow[] = []
    const centerRows: SeatRow[] = []
    const rightRows: SeatRow[] = []

    // Load ONLY first 3 rows immediately (minimal data)
    leftRows.push([_, _, _, seat('regular'), seat('regular')])
    leftRows.push([_, seat('regular'), seat('regular'), seat('regular'), seat('regular')])
    leftRows.push([_, seat('regular'), seat('vip'), seat('regular'), seat('regular')])

    // Minimal center rows (just 2 rows)
    centerRows.push(Array.from({ length: 14 }).map(() => seat('regular')))
    centerRows.push(Array.from({ length: 14 }).map(() => seat('regular')))

    // Minimal right rows (just 1 row)
    rightRows.push([seat('regular'), seat('regular'), _, _, _])

    return { leftRows, centerRows, rightRows }
}

// ... rest of your components (SeatComponent, RowComponent, BlockComponent)

interface SeatComponentProps {
    seat: Seat
    onPress: () => void,
    screenType: string
}

const SeatComponent = memo<SeatComponentProps>(({ seat, onPress, screenType }) => {
    const seatColor = COLORS[seat.status]

    return (
        <TouchableOpacity
            style={{ justifyContent: 'center', alignItems: 'center' }}
            onPress={onPress}
        >
            <View style={{
                borderRadius: 6,
                marginHorizontal: 3,
                backgroundColor: seatColor,
                ...getWidthHeight(screenType, 'upper')
                // width: 5,
                // height: 3
            }} />
            <View style={{
                borderRadius: 6,
                marginHorizontal: 3,
                backgroundColor: seatColor,
                ...getWidthHeight(screenType, 'bottom'),
                // width: 3,
                // height: 1,
                marginTop: 1
            }} />
        </TouchableOpacity>
    )
})

interface RowComponentProps {
    row: SeatRow
    rowIndex: number
    blockName: 'left' | 'center' | 'right'
    onSeatPress: (rowIdx: number, colIdx: number) => void,
    screenType: string
}

const RowComponent = memo<RowComponentProps>(({
    row,
    rowIndex,
    blockName,
    onSeatPress,
    screenType
}) => {
    const renderSeat = useCallback(({ item, index }: { item: Seat | null, index: number }) => {
        if (!item) {
            return <View key={`${blockName}-${rowIndex}-${index}`} style={[styles.empty, { ...getWidthHeight(screenType, 'upper') }]} />
        }

        return (
            <SeatComponent
                key={`${blockName}-${rowIndex}-${index}-${item.id}`}
                seat={item}
                onPress={() => onSeatPress(rowIndex, index)}
                screenType={screenType}
            />
        )
    }, [blockName, rowIndex, onSeatPress])

    return (
        <View style={styles.row}>
            <FlatList
                data={row}
                renderItem={renderSeat}
                keyExtractor={(item, index) =>
                    item ? item.id : `empty-${blockName}-${rowIndex}-${index}`
                }
                horizontal
                scrollEnabled={false}
                showsHorizontalScrollIndicator={false}
                initialNumToRender={row.length}
                windowSize={1}
                maxToRenderPerBatch={row.length}
                updateCellsBatchingPeriod={50}
            />
        </View>
    )
})

interface BlockComponentProps {
    rows: SeatRow[]
    blockName: 'left' | 'center' | 'right'
    onSeatPress: (rowIdx: number, colIdx: number) => void,
    screenType: string
}

const BlockComponent = memo<BlockComponentProps>(({
    rows,
    blockName,
    onSeatPress,
    screenType
}) => {
    const renderRow = useCallback(({ item, index }: { item: SeatRow, index: number }) => (
        <RowComponent
            row={item}
            rowIndex={index}
            blockName={blockName}
            onSeatPress={onSeatPress}
            screenType={screenType}
        />
    ), [blockName, onSeatPress])

    return (
        <View style={styles.block}>
            <FlatList
                data={rows}
                renderItem={renderRow}
                keyExtractor={(_, index) => `${blockName}-row-${index}`}
                scrollEnabled={false}
                showsVerticalScrollIndicator={false}
                initialNumToRender={rows.length}
                windowSize={3}
                maxToRenderPerBatch={rows.length}
                updateCellsBatchingPeriod={50}
                removeClippedSubviews={false}
            />
        </View>
    )
})

interface HallSeatLayoutProps {
    screenType?: string 
}


const HallSeatLayout: React.FC<HallSeatLayoutProps> = (props) => {
    const [isLoading, setIsLoading] = useState(true)
    const [visibleRows, setVisibleRows] = useState(() => generateLayoutInChunks())
    const [allRows, setAllRows] = useState<ReturnType<typeof generateLayout> | null>(null)

    // Load full layout in background after interaction
    useEffect(() => {
        const task = InteractionManager.runAfterInteractions(() => {
            setTimeout(() => {
                const fullLayout = generateLayout()
                setAllRows(fullLayout)
                setIsLoading(false)
            }, 50)
        })

        return () => task.cancel()
    }, [])

    const { leftRows, centerRows, rightRows } = allRows || visibleRows

    const createSeatPressHandler = useCallback((
        block: 'left' | 'center' | 'right'
    ) => {
        return (rowIdx: number, colIdx: number) => {
            if (!allRows) return

            const blockKey = block + 'Rows' as keyof typeof allRows
            const currentRows = allRows[blockKey]
            const current = currentRows[rowIdx]?.[colIdx]

            if (!current || current.status === 'unavailable') return

            const updatedRows = currentRows.map((r, ri) =>
                ri === rowIdx
                    ? r.map((s, ci) =>
                        ci === colIdx && s
                            ? { ...s, status: s.status === 'selected' ? 'regular' : 'selected' }
                            : s
                    )
                    : r
            )

            setAllRows(prev => prev ? ({ ...prev, [blockKey]: updatedRows }) : null)
        }
    }, [allRows])

    const handleLeftSeatPress = useMemo(
        () => createSeatPressHandler('left'),
        [createSeatPressHandler]
    )

    const handleCenterSeatPress = useMemo(
        () => createSeatPressHandler('center'),
        [createSeatPressHandler]
    )

    const handleRightSeatPress = useMemo(
        () => createSeatPressHandler('right'),
        [createSeatPressHandler]
    )

    // Show minimal loader if still loading full data
    if (isLoading && !allRows) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="small" color={colors.primary} />
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <View style={styles.hall}>
                <BlockComponent
                    rows={leftRows}
                    blockName="left"
                    onSeatPress={handleLeftSeatPress}
                    screenType={props.screenType ?? 'small'}
                />
                <View style={styles.aisle} />
                <BlockComponent
                    rows={centerRows}
                    blockName="center"
                    onSeatPress={handleCenterSeatPress}
                    screenType={props.screenType ?? 'small'}
                />
                <View style={styles.aisle} />
                <BlockComponent
                    rows={rightRows}
                    blockName="right"
                    onSeatPress={handleRightSeatPress}
                    screenType={props.screenType ?? 'small'}
                />

            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        // padding: 16,
        // alignItems: 'flex-start',
    },
    hall: {
        // backgroundColor:'red',
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'center',
    },
    block: {
        // optional: maxWidth ya fixed width de sakte ho agar zarurat pade
    },
    aisle: {
        width: 5,
    },
    row: {
        flexDirection: 'row',
        marginBottom: 6,
    },
    empty: {
        width: 5,
        height: 5,
        marginHorizontal: 3,
    },
    loadingContainer: {
        height: 300,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center'
    },
})

export default memo(HallSeatLayout)


// import React, { memo, useState, useCallback } from 'react';
// import { View, TouchableOpacity, StyleSheet } from 'react-native';

// type SeatStatus = 'selected' | 'unavailable' | 'vip' | 'regular';

// interface Seat {
//   id: string;
//   status: SeatStatus;
// }

// type SeatRow = Array<Seat | null>;

// const COLORS: Record<SeatStatus, string> = {
//   selected: '#CD9D0F',
//   unavailable: '#A6A6A6',
//   vip: '#564CA3',
//   regular: '#61C3F2',
// };

// // ──────────────────────────────────────────────
// // Layout sirf EK baar banega — kabhi regenerate nahi hoga
// const generateStaticLayout = () => {
//   let counter = 1;
//   const seat = (status: SeatStatus): Seat => ({
//     id: `s-${counter++}`,
//     status,
//   });
//   const _ = null;

//   const leftRows: SeatRow[] = [];
//   leftRows.push([_, _, _, seat('regular'), seat('regular')]);
//   leftRows.push(
//     [_, seat('regular'), seat('regular'), seat('regular'), seat('regular')],
//     [_, seat('regular'), seat('vip'), seat('regular'), seat('regular')],
//     [_, seat('regular'), seat('regular'), seat('regular'), seat('regular')],
//   );
//   for (let i = 0; i < 10; i++) {
//     leftRows.push([seat('vip'), seat('regular'), seat('regular'), seat('regular'), seat('regular')]);
//   }
//   leftRows.push([_, seat('vip'), seat('vip'), seat('selected'), _]);

//   // CENTER
//   const centerRows: SeatRow[] = [];
//   for (let i = 0; i < 14; i++) {
//     centerRows.push(Array(14).fill(0).map(() => seat('regular')));
//   }
//   centerRows.push([
//     _, seat('regular'), seat('regular'), seat('regular'), seat('regular'),
//     _, _, _,
//     seat('regular'), seat('regular'), seat('regular'), seat('regular'),
//     _, _,
//   ]);

//   // RIGHT
//   const rightRows: SeatRow[] = [];
//   rightRows.push([seat('regular'), seat('regular'), _, _, _]);
//   rightRows.push(
//     [seat('regular'), seat('regular'), seat('regular'), seat('regular')],
//     [seat('regular'), seat('vip'), seat('regular'), seat('regular')],
//     [seat('regular'), seat('regular'), seat('regular'), seat('regular')],
//   );
//   for (let i = 0; i < 10; i++) {
//     rightRows.push([seat('regular'), seat('regular'), seat('regular'), seat('regular'), seat('regular')]);
//   }
//   rightRows.push([_, seat('vip'), seat('vip'), seat('vip'), _]);

//   return { leftRows, centerRows, rightRows };
// };

// // ──────────────────────────────────────────────
// // Ek single seat — memoized
// const SeatItem = memo(({ seat, onPress }: { seat: Seat | null; onPress?: () => void }) => {
//   if (!seat) {
//     return <View style={styles.empty} />;
//   }

//   const color = COLORS[seat.status === 'selected' ? 'selected' : seat.status];

//   if (seat.status === 'unavailable') {
//     return <View style={[styles.seatBase, { backgroundColor: color }]} />;
//   }

//   return (
//     <TouchableOpacity
//       activeOpacity={0.7}
//       onPress={onPress}
//       style={styles.seatTouchable}
//     >
//       <View style={[styles.seatBase, { backgroundColor: color }]} />
//       <View style={[styles.seatSmall, { backgroundColor: color }]} />
//     </TouchableOpacity>
//   );
// });

// // ──────────────────────────────────────────────
// const SeatRow = memo(
//   ({
//     row,
//     rowIndex,
//     blockName,
//     onSeatPress,
//     getSeatStatus,
//   }: {
//     row: SeatRow;
//     rowIndex: number;
//     blockName: 'left' | 'center' | 'right';
//     onSeatPress: (b: 'left' | 'center' | 'right', r: number, c: number) => void;
//     getSeatStatus: (s: Seat | null) => SeatStatus;
//   }) => {
//     return (
//       <View style={styles.row}>
//         {row.map((seat, colIndex) => {
//           const effectiveStatus = seat ? getSeatStatus(seat) : null;
//           const effectiveSeat = seat ? { ...seat, status: effectiveStatus } : null;

//           return (
//             <SeatItem
//               key={seat?.id ?? `e-${rowIndex}-${colIndex}`}
//               seat={effectiveSeat}
//               onPress={
//                 seat && seat.status !== 'unavailable'
//                   ? () => onSeatPress(blockName, rowIndex, colIndex)
//                   : undefined
//               }
//             />
//           );
//         })}
//       </View>
//     );
//   },
//   (prev, next) => prev.row === next.row && prev.onSeatPress === next.onSeatPress // strict equality check
// );

// // ──────────────────────────────────────────────
// const HallSeatLayout: React.FC = () => {
//   const [layout] = useState(generateStaticLayout);
//   const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

//   const toggleSeat = useCallback((id: string) => {
//     setSelectedIds(prev => {
//       const next = new Set(prev);
//       if (next.has(id)) next.delete(id);
//       else next.add(id);
//       return next;
//     });
//   }, []);

//   const onSeatPress = useCallback(
//     (block: 'left' | 'center' | 'right', rowIdx: number, colIdx: number) => {
//       const rows = layout[`${block}Rows` as keyof typeof layout];
//       const seat = rows?.[rowIdx]?.[colIdx];
//       if (seat && seat.status !== 'unavailable') {
//         toggleSeat(seat.id);
//       }
//     },
//     [layout, toggleSeat]
//   );

//   const getSeatStatus = useCallback(
//     (seat: Seat | null): SeatStatus => {
//       if (!seat) return 'regular'; // fallback
//       return selectedIds.has(seat.id) ? 'selected' : seat.status;
//     },
//     [selectedIds]
//   );

//   const renderBlock = useCallback(
//     (rows: SeatRow[], blockName: 'left' | 'center' | 'right') => (
//       <View style={styles.block}>
//         {rows.map((row, rowIndex) => (
//           <SeatRow
//             key={rowIndex}
//             row={row}
//             rowIndex={rowIndex}
//             blockName={blockName}
//             onSeatPress={onSeatPress}
//             getSeatStatus={getSeatStatus}
//           />
//         ))}
//       </View>
//     ),
//     [onSeatPress, getSeatStatus]
//   );

//   return (
//     <View style={styles.container}>
//       <View style={styles.hall}>
//         {renderBlock(layout.leftRows, 'left')}
//         <View style={styles.aisle} />
//         {renderBlock(layout.centerRows, 'center')}
//         <View style={styles.aisle} />
//         {renderBlock(layout.rightRows, 'right')}
//       </View>
//     </View>
//   );
// };

// // ──────────────────────────────────────────────
// const styles = StyleSheet.create({
//   container: {},
//   hall: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     justifyContent: 'center',
//   },
//   block: {},
//   aisle: {
//     width: 5, // original aisle width
//   },
//   row: {
//     flexDirection: 'row',
//     marginBottom: 6, // original
//   },
//   seatTouchable: {
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   seatBase: {
//     borderRadius: 6,
//     marginHorizontal: 3,
//     width: 5,
//     height: 3,
//   },
//   seatSmall: {
//     borderRadius: 6,
//     marginHorizontal: 3,
//     width: 3,
//     height: 1,
//     marginTop: 1,
//   },
//   empty: {
//     width: 5 + 3 * 2, // ≈ seat + margins
//     height: 5,
//     marginHorizontal: 3,
//   },
// });

// export default memo(HallSeatLayout);

