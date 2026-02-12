<!-- <template>
<v-app>
   <v-container>
     
      <v-sheet elevation="4">

        <v-tabs color="primary" hide-slider v-model="tab">
          <v-tab value="general">General</v-tab>
          <v-tab value="pos">POS registers</v-tab>
        </v-tabs>
      
        <v-divider></v-divider>
      
        <v-tabs-window v-model="tab">

          <v-tabs-window-item value="general">
            <GeneralTab :selectedOption="selected"
              @update-option="selected= $event" />
          </v-tabs-window-item>

          <v-tabs-window-item value="pos">
            <PosRegistersTab :selectedOption="selected" />
          </v-tabs-window-item>
          
        </v-tabs-window>
      </v-sheet>
   </v-container>
 </v-app>
</template>


<script setup>
  import { ref } from 'vue'
  import GeneralTab from './components/GeneralTab.vue'
  import PosRegistersTab from './components/PosRegistersTab.vue'

  const tab=ref('general')
  const selected=ref('LightSpeed POS (X-Series)')

</script> -->

<template>
  <v-app>
    <router-view />
  </v-app>
</template>
