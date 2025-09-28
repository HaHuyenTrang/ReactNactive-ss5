import React from 'react';
import { SafeAreaView, ScrollView } from 'react-native';
import Bai2 from './Bai2';

export default function B2() {
    return (
        <SafeAreaView>
            <ScrollView contentContainerStyle={{ alignItems: 'center' }}>
                <Bai2
                    avatarUrl="https://scontent.fhan17-1.fna.fbcdn.net/v/t39.30808-6/516635618_1075035611493274_1377968679584590754_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=833d8c&_nc_ohc=3Ntk9OBcs7UQ7kNvwHwgfde&_nc_oc=Adka62drljwRjGQk-D_xaaV16J5vnZQEvs6jRmaRfzdhWsWMLsCYwxKRwXPoaJ1qOcA&_nc_zt=23&_nc_ht=scontent.fhan17-1.fna&_nc_gid=15GWSUj7MXwWTC1udaWEiA&oh=00_AfYEA9YOkbiOW8gVgk2UXZFDbx3E2hdwG4vzjNsJn69YYQ&oe=68DC0CD4"
                    name="Cheng Cheng"
                    jobTitle="Lập trình viên React Native"
                    contactInfo="Email: chengcheng@example.com"
                />
                <Bai2
                    avatarUrl="https://scontent.fhan17-1.fna.fbcdn.net/v/t39.30808-6/486170021_986891843640985_4795225083347640263_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=833d8c&_nc_ohc=GFO9dSFk6w8Q7kNvwGnIox6&_nc_oc=Adl2xAwEDC_j64lLzWEmkKMwM9qeB8VZ7D2_qVs2-i8QM-za4Lcaf-f227MjWKrhfVk&_nc_zt=23&_nc_ht=scontent.fhan17-1.fna&_nc_gid=MrKRoJF5BBtZGO7Yj13Iqw&oh=00_AfY5GqMsRdCJxmIZM_FrIVRICOxk7SsFrSWhXSgR_ZMnsQ&oe=68DC0C7B"
                    name="Chagggggg"
                    jobTitle="Thiết kế UI/UX"
                    contactInfo="SĐT: 0987 654 321"
                />
            </ScrollView>
        </SafeAreaView>
    );
}
