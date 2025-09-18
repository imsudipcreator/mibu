import PText from '@/components/ui/poppins-text'
import React from 'react'
import { Dimensions, ScrollView, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const walletsMock = [
    { number: "1120 4450 6645", balance: 20000, currency: "USD", name: "Sudip Mahata", type: "Default" },
    { number: "1120 4450 6645", balance: 20000, currency: "USD", name: "Sudip Mahata", type: "Default" },
]

const { width } = Dimensions.get("screen")

export default function WalletScreen() {
    return (
        <SafeAreaView className='flex-1 bg-white'>
            <ScrollView contentContainerStyle={{ alignItems: "center" }} className='flex-1 flex flex-col px-5'>
                {/**My wallets */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ width }} className='flex flex-row  w-full px-4'>
                    {walletsMock.map((wallet, index) => (
                        <View key={index} style={{ width: width - 50 }} className='w-full rounded-2xl aspect-video bg-slate-400 shrink-0 mr-3'>
                            <PText>{wallet.name}</PText>
                        </View>
                    ))}
                </ScrollView>
            </ScrollView>
        </SafeAreaView>
    )
}