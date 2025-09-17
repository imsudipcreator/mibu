import React from 'react'
import { Text, TextProps } from 'react-native'

const PText = ({ children, className, ...props }: TextProps) => {
    return (
        <Text className={`font-poppins-regular ${className}`}  {...props}>
            {children}
        </Text>
    )
}

export default PText