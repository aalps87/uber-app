import { Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { ButtonProps } from '@/types/type'

const getBgVariant = (variant: ButtonProps['bgVariant']) => {
    switch (variant) {
        case 'secondary':
            return 'bg-gray-500'
        case 'danger':
            return 'bg-red-500'
        case 'success':
            return 'bg-green-500'
        case 'outline':
            return 'bg-transparent'
        default:
            return 'bg-[#0286ff]'
    }
}

const CustomButton = ({
    onPress,
    title,
    bgVariant = 'primary',
    textVariant,
    IconLeft,
    IconRight,
    className,
    ...props
}: ButtonProps) => {
    return (
        <TouchableOpacity onPress={onPress} className={`w-full rounded-full flex flex-row justify-center items-center shadow-md shadow-neutral-400/70 p-3 ${getBgVariant(bgVariant)} ${className}`} {...props}>
            {IconLeft && <IconLeft />}
            <Text className={`text-lg font-bold text-${textVariant}`}>{title}</Text>
            {IconRight && <IconRight />}
        </TouchableOpacity>
    )
}

export default CustomButton