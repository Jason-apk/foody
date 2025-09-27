import CartButton from "@/components/CartButton";
import { images, offers } from "@/constants";
import cn from "clsx";
import { Fragment } from "react";
import { FlatList, Image, Pressable, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
   <SafeAreaView className="flex-1 ">
    

   <FlatList 
    ListHeaderComponent={()=> (
        <View className="flex-row flex-between  w-full my-5 ">
              <View className="flex-start ">
                <Text className="text-primary small-bold ">
                  DELIVER TO
                </Text>
                <TouchableOpacity className="flex-center flex-row mt-0.5 gap-x-1">
                  <Text className="paragraph-bold text-dark-100">Croatia</Text>
                  <Image source={images.arrowDown} className="size-3" resizeMode="contain"/>
                </TouchableOpacity>
              </View>
              <CartButton/>
            </View>
  )}
   contentContainerClassName="px-5 pb-20"
   showsVerticalScrollIndicator={false}
   data={offers}
    renderItem={({item,index}) => {
    const isEven = index % 2 === 0
    return (
      <View>
        <Pressable 
        android_ripple={{color:"#fffff22"}}
        className={cn("offer-card " ,isEven? "flex-row-reverse":"flex-row")}style={{backgroundColor:item.color}}>
         {() => (
          <Fragment>
            <View className="  w-1/2">
            <Image source={item.image} className="size-full" resizeMode="contain"/>

            </View>
            <View className={cn("offer-card__info",isEven? "pl-10": "pr-10")}>
              <Text 
              className="h1-bold text-white leading-light"
              >{item.title}</Text>
              <Image 
              className="size-10"
              resizeMode="contain"
              tintColor="#ffffff"
              source={images.arrowRight}/>
            </View>
          </Fragment>
         )}
        </Pressable>
      </View>
    )
   }}
  
   
   />
   </SafeAreaView>
  );
}

