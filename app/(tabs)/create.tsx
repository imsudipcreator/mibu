import PText from '@/components/ui/poppins-text'
import React, { useState } from 'react'
import { Pressable, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'


const spendBtns = ['expenses', 'income']

export default function CreateScreen() {
    const [selectedUsage, setSelectedUsage] = useState(spendBtns[0])
    return (
        <SafeAreaView className='flex-1 bg-white'>
            <View className='flex-1 flex flex-col items-center justify-center'>
                <View className={'flex flex-row items-center gap-4'}>
                    {
                        spendBtns.map((btn, index) => (
                            <Pressable key={index} className={`rounded-full px-3 py-1 border  flex items-center justify-center ${selectedUsage === btn ? ' border-black' : 'border-transparent'}`} onPress={() => setSelectedUsage(btn)}>
                                <PText>{btn}</PText>
                            </Pressable>
                        ))
                    }
                </View>
            </View>
        </SafeAreaView>
    )
}