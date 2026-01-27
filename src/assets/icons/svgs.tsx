import * as React from "react"
import Svg, { Circle, ClipPath, Defs, G, LinearGradient, Mask, Path, Rect, Stop, SvgProps } from "react-native-svg"



interface IconProps extends SvgProps {
    color?: string
}


const dashboardIcon: React.FC<IconProps> = (props) => {
    return (
        <Svg
            width={16}
            height={16}
            viewBox="0 0 16 16"
            fill="none"
            {...props}
        >
            <Circle cx={13} cy={3} r={3} fill={props.color ?? "#827D88"} />
            <Circle cx={13} cy={13} r={3} fill={props.color ?? "#827D88"} />
            <Circle cx={3} cy={13} r={3} fill={props.color ?? "#827D88"} />
            <Circle cx={3} cy={3} r={3} fill={props.color ?? "#827D88"} />
        </Svg>
    )
}


const watchBottomIcon: React.FC<IconProps> = (props) => {
    return (
        <Svg
            width={18}
            height={18}
            viewBox="0 0 18 18"
            fill="none"
            {...props}
        >
            <Path
                d="M16.817 1.163A4.076 4.076 0 0013.972 0H4.007C2.927 0 1.93.415 1.163 1.183A3.94 3.94 0 000 4.007v9.965c0 1.08.415 2.076 1.183 2.845A3.972 3.972 0 004.028 18h9.944c1.08 0 2.076-.415 2.845-1.183A3.972 3.972 0 0018 13.972V4.007a4.19 4.19 0 00-1.183-2.844zM12.29 9.509l-5.211 3.01a.477.477 0 01-.291.083.477.477 0 01-.29-.083.592.592 0 01-.291-.519V5.98c0-.208.103-.416.29-.52a.62.62 0 01.602 0l5.211 3.01c.187.104.291.312.291.52a.612.612 0 01-.311.519z"
                fill={props.color ?? "#fff"}
            />
        </Svg>
    )
}
const mediaLibraryBottomIcon: React.FC<IconProps> = (props) => {
    return (
        <Svg
            width={18}
            height={18}
            viewBox="0 0 18 18"
            fill="none"
            {...props}
        >
            <Rect
                y={3.47369}
                width={18}
                height={14.5263}
                rx={0.947368}
                fill={props.color ?? "#827D88"}
            />
            <Path
                d="M16.105 1.579c.505 0 .632.526.632.79H.947c0-.632.421-.79.632-.79h14.526zM15.246 0c.435 0 .543.421.543.632H2.21c0-.506.363-.632.544-.632h12.492z"
                fill={props.color ?? "#827D88"}
            />
        </Svg>
    )
}
const moreBottomIcon: React.FC<IconProps> = (props) => {
    return (
        <Svg
            width={18}
            height={13}
            viewBox="0 0 18 13"
            fill="none"
            {...props}
        >
            <Path
                d="M0 6.145a1 1 0 001 1h1.063a1 1 0 001-1v-.17a1 1 0 00-1-1H1a1 1 0 00-1 1v.17zm0 4.998a1 1 0 001 1h1.063a1 1 0 001-1v-.28a1 1 0 00-1-1H1a1 1 0 00-1 1v.28zm0-10.06a1 1 0 001 1h1.063a1 1 0 001-1V1a1 1 0 00-1-1H1a1 1 0 00-1 1v.082zm4.593 5.062a1 1 0 001 1h11a1 1 0 001-1v-.17a1 1 0 00-1-1h-11a1 1 0 00-1 1v.17zm0 4.998a1 1 0 001 1h11a1 1 0 001-1v-.28a1 1 0 00-1-1h-11a1 1 0 00-1 1v.28zM5.593 0a1 1 0 00-1 1v.082a1 1 0 001 1h11a1 1 0 001-1V1a1 1 0 00-1-1h-11z"
                fill={props.color ?? "#fff"}
            />
        </Svg>
    )
}
const searchIcon: React.FC<IconProps> = (props) => {
    return (
        <Svg
            width={36}
            height={36}
            viewBox="0 0 36 36"
            fill="none"
            {...props}
        >
            <Path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M24.713 24.359l-4.053-4.053a5.67 5.67 0 10-1.114 1.114l4.053 4.052 1.114-1.113zm-4.485-7.467a4.095 4.095 0 11-8.19 0 4.095 4.095 0 018.19 0z"
                fill={props.color ?? "#202C43"}
            />
        </Svg>
    )
}


const backIcon: React.FC<IconProps> = (props) => {
    return (
        <Svg
            width={30}
            height={30}
            viewBox="0 0 30 30"
            fill="none"
            {...props}
        >
            <Path d="M18.75 22.5l-7.5-7.5 7.5-7.5" stroke={props.color ?? "#fff"} strokeWidth={2} />
        </Svg>
    )
}
const watchTrailerIcon: React.FC<IconProps> = (props) => {
    return (
        <Svg
            width={8}
            height={12}
            viewBox="0 0 8 12"
            fill="none"
            {...props}
        >
            <Path
                d="M8 5.998a.433.433 0 01-.042.186.39.39 0 01-.114.142L.57 11.928a.341.341 0 01-.375.028.38.38 0 01-.143-.148A.43.43 0 010 11.6V.397A.43.43 0 01.053.188.38.38 0 01.196.041.335.335 0 01.56.069L7.833 5.67c.05.036.091.084.12.141.03.058.046.122.047.187z"
                fill="#fff"
            />
        </Svg>
    )
}
const hallSeatTopCurve: React.FC<IconProps> = (props) => {
    return (
        <Svg
            width={145}
            height={17}
            viewBox="0 0 145 17"
            fill="none"
            // xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <Mask
                id="a"
                style={{
                    maskType: "alpha"
                }}
                maskUnits="userSpaceOnUse"
                x={0}
                y={0}
                width={145}
                height={17}
            >
                <Path fill="#C4C4C4" d="M0 0H144.255V16.2075H0z" />
            </Mask>
            <G mask="url(#a)">
                <Path
                    d="M71.959 1.234c31.625 0 60.252 4.579 80.969 11.977 10.359 3.7 18.734 8.102 24.517 12.985 5.784 4.884 8.965 10.237 8.965 15.842s-3.181 10.96-8.965 15.843c-5.783 4.883-14.159 9.285-24.517 12.984-20.717 7.398-49.344 11.977-80.969 11.977-31.626 0-60.253-4.579-80.97-11.977-10.358-3.7-18.734-8.101-24.517-12.984-5.784-4.884-8.965-10.238-8.965-15.843s3.18-10.958 8.965-15.842c5.783-4.883 14.158-9.286 24.517-12.985C11.706 5.813 40.333 1.234 71.96 1.234z"
                    fill="url(#paint0_linear_31913_5213)"
                    fillOpacity={0.3}
                    stroke="#61C3F2"
                    strokeWidth={0.215238}
                />
            </G>
            <Defs>
                <LinearGradient
                    id="paint0_linear_31913_5213"
                    x1={71.9586}
                    y1={1.12686}
                    x2={71.9586}
                    y2={12.5827}
                    gradientUnits="userSpaceOnUse"
                >
                    <Stop stopColor="#61C3F2" stopOpacity={0.26} />
                    <Stop offset={1} stopColor="#61C3F2" stopOpacity={0} />
                </LinearGradient>
            </Defs>
        </Svg>
    )
}
const hallSeatTopCurve2: React.FC<IconProps> = (props) => {
    return (
        <Svg
            width={328}
            height={37}
            viewBox="0 0 328 37"
            fill="none"
            {...props}
        >
            <Mask
                id="a"
                style={{
                    maskType: "alpha"
                }}
                maskUnits="userSpaceOnUse"
                x={0}
                y={0}
                width={328}
                height={37}
            >
                <Path fill="#C4C4C4" d="M0 0H327.844V36.8342H0z" />
            </Mask>
            <G mask="url(#a)">
                <Path
                    d="M163.538 2.805c71.874 0 136.933 10.405 184.015 27.219 23.542 8.407 42.577 18.413 55.721 29.51 13.145 11.1 20.373 23.267 20.373 36.005 0 12.737-7.228 24.905-20.373 36.003-13.144 11.098-32.179 21.104-55.721 29.511-47.082 16.814-112.141 27.219-184.015 27.219-71.875 0-136.935-10.405-184.017-27.219-23.542-8.407-42.576-18.413-55.72-29.511-13.145-11.098-20.374-23.266-20.374-36.004 0-12.737 7.23-24.904 20.374-36.003 13.144-11.098 32.178-21.104 55.72-29.511C26.603 13.21 91.663 2.805 163.538 2.805z"
                    fill="url(#paint0_linear_42_13246)"
                    fillOpacity={0.3}
                    stroke="#61C3F2"
                    strokeWidth={0.489163}
                />
            </G>
            <Defs>
                <LinearGradient
                    id="paint0_linear_42_13246"
                    x1={163.538}
                    y1={2.561}
                    x2={163.538}
                    y2={28.5963}
                    gradientUnits="userSpaceOnUse"
                >
                    <Stop stopColor="#61C3F2" stopOpacity={0.26} />
                    <Stop offset={1} stopColor="#61C3F2" stopOpacity={0} />
                </LinearGradient>
            </Defs>
        </Svg>
    )
}
const crossIcon: React.FC<IconProps> = (props) => {
    return (
        <Svg
            width={16}
            height={16}
            viewBox="0 0 16 16"
            fill="none"
            {...props}
        >
            <G
                clipPath="url(#clip0_39_13191)"
                stroke="#202C43"
                strokeWidth={1.45667}
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <Path d="M10.949 4.441l-6.605 6.407M4.45 4.336l6.51 6.512" />
            </G>
            <Defs>
                <ClipPath id="clip0_39_13191">
                    <Path
                        fill="#fff"
                        transform="rotate(45 3.795 9.161)"
                        d="M0 0H10.7333V10.7333H0z"
                    />
                </ClipPath>
            </Defs>
        </Svg>
    )
}



export const Icons = {
    dashboardIcon,
    watchBottomIcon,
    mediaLibraryBottomIcon,
    moreBottomIcon,
    searchIcon,
    backIcon,
    watchTrailerIcon,
    hallSeatTopCurve,
    hallSeatTopCurve2,
    crossIcon
}
