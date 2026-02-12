<template>
  <v-sheet class="pa-6">
    <v-row align-content="center" class="flex-nowrap">
      <v-col cols="auto" class="pl-6 pr-1">
        <div class="text-body-1 font-weight-medium"> POS System</div>

      </v-col>

      <v-col cols="4">
        <v-select
          v-model="localOption"
          :items="options"
          variant="outlined"
          bg-color="grey-lighten-4"
          density="comfortable"
          hide-details
          rounded="lg"
        />
      </v-col>
    </v-row>

    <v-row class="flex-nowrap">
        <v-col cols="auto" class="pl-7 pr-3"> Integration Type </v-col>
        <v-col>OAuth2</v-col>
    </v-row>
  </v-sheet>
</template>



<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  selectedOption: String,
})


const emit =defineEmits(['update-option'])

const options = ['Lightspeed POS (X-series)', 'Square POS']
const localOption = ref(props.selectedOption)

watch(localOption, (val) => { emit('update-option', val) })

</script>
