
import PText from '@/components/ui/poppins-text';
import { useGlobalContext } from '@/contexts/global-context';
import { ArrowDown01Icon, Search01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react-native';
import { useState } from 'react';
import { Dimensions, Pressable, ScrollView, View } from 'react-native';
import {
  LineChart
} from "react-native-chart-kit";
import { SafeAreaView } from 'react-native-safe-area-context';


const mock_expense = [
  { emoji: "🍔", title: "pet care", desc: "petco", amount: 100.99 },
  { emoji: "☕", title: "coffee", desc: "starbucks", amount: 20.95 },
  { emoji: "🛒", title: "groceries", desc: "walmart", amount: 85.50 },
  { emoji: "🎬", title: "entertainment", desc: "netflix", amount: 15.99 },
  { emoji: "🚗", title: "transportation", desc: "uber", amount: 34.20 },
  { emoji: "👕", title: "clothing", desc: "uniqlo", amount: 65.00 },
  { emoji: "🏋️", title: "fitness", desc: "gym membership", amount: 45.99 },
  { emoji: "📚", title: "books", desc: "amazon", amount: 29.95 },
  { emoji: "💻", title: "tech", desc: "apple store", amount: 1200.00 },
  { emoji: "🍕", title: "dining out", desc: "dominos", amount: 25.75 },
  { emoji: "🛏️", title: "home", desc: "ikea", amount: 199.99 },
  { emoji: "✈️", title: "travel", desc: "delta airlines", amount: 499.50 },
  { emoji: "💡", title: "utilities", desc: "electric bill", amount: 60.30 },
  { emoji: "📱", title: "phone", desc: "verizon", amount: 75.00 },
  { emoji: "🍦", title: "dessert", desc: "baskin robbins", amount: 12.45 }
];


const data = {
  labels: ["January", "February", "March", "April", "May"],
  datasets: [
    {
      data: [0, 45, 28, 80, 99],
      color: () => `black`, // optional

      strokeWidth: 2.5 // optional
    }
  ],
};

const months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]

const { width } = Dimensions.get("screen")

export default function HomeScreen() {
  const [selectedMonth, setSelectedMonth] = useState(months[0])
  const { balance } = useGlobalContext()
  return (
    <SafeAreaView className='flex-1 bg-white'>
      <ScrollView contentContainerStyle={{ alignItems: "center" }} className='flex-1 flex flex-col '>
        {/** Header */}
        <View className='w-full min-h-1/3 flex flex-col items-center justify-center py-7 gap-6'>
          {/** Filter */}
          <View className='flex flex-row items-center gap-3'>
            <View className='rounded-[9999px] py-1 px-2 border border-black flex flex-row items-center'>
              <PText className='ml-1'>this month</PText>
              <HugeiconsIcon icon={ArrowDown01Icon} color={"black"} strokeWidth={1.1} size={20} />
            </View>
            <View>
              <HugeiconsIcon icon={Search01Icon} color={"black"} strokeWidth={1} size={28} />
            </View>
          </View>
          {/** Cash */}
          <PText className='text-5xl font-poppins-medium '>
            ₹{balance}
          </PText>
          {/** Graph */}
          <LineChart
            data={data}
            width={width}
            height={220}
            withVerticalLabels={false}
            withHorizontalLabels={false}
            // withDots={false}
            withVerticalLines={false}
            withHorizontalLines={false}
            withShadow={false}
            bezier
            chartConfig={{
              backgroundGradientFrom: "white",
              backgroundGradientTo: "white",
              color: () => `red`,
              labelColor: () => `black`,

              style: {
                borderRadius: 16
              },
              propsForDots: {
                r: "6",
                stroke: "black",
                strokeWidth: "2",
                fill: "white"
              }
            }}
          />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ alignItems: 'center' }} className='w-[95%] min-h-14 flex flex-row'>
            {
              months.map(m => (
                <Pressable onPress={() => setSelectedMonth(m)} key={m} className='shrink-0 mx-5 h-full'>
                  <PText className={`text-lg ${selectedMonth === m ? 'text-black font-poppins-medium' : 'text-gray-500'}`}>{m}</PText>
                </Pressable>
              ))
            }
          </ScrollView>
        </View>

        {/** Today's Expenses */}
        <View className='w-[90%] flex flex-col items-center'>
          <View className='w-full py-3 border-b border-zinc-400 flex flex-row items-center justify-between'>
            <PText className='text-zinc-500'>today</PText>
            <PText className='text-zinc-500'>-₹308.45</PText>
          </View>
          <View className='w-full flex flex-col items-center gap-7 py-4'>
            {
              mock_expense.map(m => (
                <View key={m.title} className='flex items-center flex-row  gap-4'>
                  <PText className='text-3xl'>{m.emoji}</PText>
                  <View className='flex-1 flex flex-row items-center  justify-between'>
                    <View className='flex flex-col '>
                      <PText className='font-medium text-lg'>{m.title}</PText>
                      <PText className='text-zinc-500 font-medium'>{m.desc}</PText>
                    </View>
                    <PText className='font-medium'>{"-₹"}{m.amount}</PText>
                  </View>
                </View>
              ))
            }
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
