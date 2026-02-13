<template>
    <v-sheet class="pa-4 d-flex flex-column">
    <v-row align="center" class="mb-4">
      <v-col cols="auto">
        <div class="text-body-1 font-weight-bold"> {{ selectedOption }} registers </div>
      </v-col>

      <v-spacer />

      <div class="d-flex align-center" style="gap: 8px;">
        <v-text-field
          v-model="search"
          density="compact"
          variant="outlined"
          hide-details
          placeholder="Filter for store and register names"
          prepend-inner-icon="mdi-magnify"
          width="240px"
        />

        
        <v-btn
            icon="mdi-plus"
            density="comfortable"
            color="grey-darken-4"
            variant="flat"
            rounded="0"
            @click="showAdd = !showAdd"
        >
        </v-btn>
    </div>
    
    </v-row>
    <div class="d-flex flex-column flex-grow-1">
    <v-form ref="form" >
    <v-data-table
      :headers="headers"
      :items="searchRows"
      item-key="id"
      class="table elevation-0"
      disable-sort
      striped="odd"
      hover
      :items-per-page="store.rows.length"
      hide-default-footer
      :height="tableHeight"
      
    >

    <template v-slot:[`item.store_id`]="{ item }">
        {{ storeName(item.store_id) }}
    </template>

    <template v-slot:[`item.register_id`]="{ item }">
        {{ registerName(item.register_id) }}
    </template>

    <template v-slot:[`item.site_id`]="{ item }">

    <v-select
      v-model="item.site_id"
      :items="siteItems"
      item-title="name"
      item-value="id"
      density="compact"
      hide-details
      style="width:220px"
      placeholder="Select Site"
      @update:model-value="item.camera_id=null"  
    />
  </template>

  <template v-slot:[`item.camera_id`]="{ item }">
    <div class="camera">
    <v-select
      v-model="item.camera_id"
      :items="getCameras(item.site_id)"
      item-title="name"
      item-value="id"
      density="compact"
      placeholder="Select Camera"
      width="240px"
      hide-details="auto"
      :rules="requiredRule"
    />

    </div>
  </template>

  <template v-slot:[`item.actions`]="{ item }">

  <v-btn
    icon="mdi-delete"
    size="small"
    variant="text"
    @click="deleteRow(item)"
  />

    </template>


    <template #no-data>
        <div class="d-flex flex-column " :style="{height:tableHeigth + 'px'}" >
            <div class="text-h5 my-2">No register</div>
            <div class="text-body-2 my-2">After adding registers,they will be shown here </div>
        </div>
    </template>
    

    </v-data-table>
</v-form>
</div>


<div class="submitt">
  <v-btn
    variant="outlined"
    @click="submitData"
    :disabled="!store.rows.length"
  >
    submit
  </v-btn>
</div>




<v-navigation-drawer
  v-model="showAdd"
  width="400"
  location="end"
>
     <div class="d-flex flex-column fill-height">
    <v-toolbar flat>
      <v-toolbar-title> Add Registers </v-toolbar-title>

      <v-spacer />

      <v-btn
        icon="mdi-close"
        variant="text"
        @click="showAdd = false"
      />
    </v-toolbar>

    <v-divider />

    <div class="pa-4 flex-grow-1 overflow-y-auto">

      <v-text-field
        v-model="treeSearch"
        density="compact"
        variant="outlined"
        hide-details
        placeholder="Filter for store and register names"
        prepend-inner-icon="mdi-magnify"
        class="mb-4"
      />

      <v-treeview
        :items="filteredTree"
        item-title="name"
        item-value="id"
        selectable
        v-model:selected="selectedTree"
        open-on-click
        select-strategy="classic"
        v-model:opened="open"
        
      />

    </div>  

    <v-divider/>


    <div class="d-flex justify-start">
      <v-btn
        variant="outlined"
        @click="showAdd = false"
        class="my-4 mx-2"
      >
        Cancel
      </v-btn>

      <v-btn
        variant="outlined"
        @click="addRegister"
        class="my-4"
        :disabled="!canAddRegisters"
      >
        Add Registers
      </v-btn>
    </div>

</div>
</v-navigation-drawer>

<v-snackbar
  v-model="success"
  location="bottom"
  timeout="2000"
  
> 
  <template>
    <v-btn
        icon="mdi-check"
        variant="text"
    >
    </v-btn>
  </template>

  Success

  <template #actions>
    <v-btn
      icon="mdi-close"
      variant="text"
      @click="success = false"
    />
  </template>
</v-snackbar>


</v-sheet>
</template> 



<script setup>
import { ref, computed,watch } from 'vue'
import { useStore } from '../stores/infoStore'

defineProps({
  selectedOption:String,
})

const search=ref('')
const store=useStore()

const showAdd=ref(false)
const treeSearch=ref('')
const selectedTree=ref([])

const open=ref([])

const form=ref(null)

// onMounted(() => {
//     store.generateRows()
// })

const storeName = (id) =>
  store.stores.find(s => s.id === id).name || ''

const registerName = (id) =>
  store.registers.find(r => r.id === id).name || ''

const siteItems = computed(() => store.sites)

const getCameras = (siteId) =>{
    if(!siteId){
        return store.cameras
    }
    return store.cameras.filter(c => c.site_id === siteId)
}

const searchRows=computed(() => {
  if (!search.value) return store.rows

  const val=search.value.toLowerCase()

  return store.rows.filter(row => {
    return( storeName(row.store_id).toLowerCase().includes(val) || registerName(row.register_id).toLowerCase().includes(val))
  })
})

const deleteRow=(item) => {
  const idx=store.rows.findIndex(row => row.id === item.id)
  if(idx !== -1){
    store.rows.splice(idx,1)
  }
}


const headers = [
  { title:'Store', key:'store_id', width:'140px',align:'start'},
  { title:'Register', key:'register_id', width:'220px' },
  { title:'Site', key:'site_id', width:'280px' },
  { title:'Camera', key:'camera_id', width:'280px' },
  { title:'', key:'actions', width:'20px',align:'end' },
]

const tableHeight=computed(() => {
  return store.rows.length ? 420 : 140
})

const data=computed(() => {
  return store.stores.map(s => ({
        id:`store-${s.id}`,
        name:s.name,
        children:store.registers.filter(r => r.store_id === s.id)
            .map(r => ({
                id:`register-${r.id}`,
                name:r.name,
            }))
        }))
    })


const filteredTree=computed(() => {
  if(!treeSearch.value) {
    open.value=[]
    return data.value
  }
  const q=treeSearch.value.toLowerCase()

  const expanded=[]

  const result = data.value.map(node => {
      
        const stores1=node.name.toLowerCase().includes(q)

        const regis=node.children.filter(child =>
            child.name.toLowerCase().includes(q)
        )

        if(stores1){
            expanded.push(node.id)
            return node
        }
        if(regis.length) {
            expanded.push(node.id)
            return{ ...node, children:regis }
        }
        return null
    }).filter(item => !!item)
    
    open.value=expanded
    return result
})


const addRegister=() => {
  selectedTree.value.forEach(id => {

    if(id.startsWith('register-')) {
      const registerId=Number(id.replace('register-', ''))
      const register=store.registers.find(r => r.id === registerId)

      const exists=store.rows.find((r)=> r.register_id === registerId)

      if(register && !exists){
        store.rows.push({
          id:Math.random(),
          store_id:register.store_id,
          register_id:register.id,
          site_id:null,
          camera_id:null,
        })
      }
    } else if(id.startsWith('store-')) {
        const storeId=Number(id.replace('store-', ''))
        const registers=store.registers.filter(r => r.store_id === storeId)

        registers.forEach(register =>{
            if(!store.rows.find(row => row.register_id === register.id)){
                store.rows.push({
                    id:Math.random(),
                    store_id:register.store_id,
                    register_id:register.id,
                    site_id:null,
                    camera_id:null,
                })
            }
        })
    }
  })
  showAdd.value=false
  selectedTree.value=[]
  treeSearch.value=''
}


watch(showAdd, (val) =>{
  if(val){
    selectedTree.value=store.rows.map( r => `register-${r.register_id}` )
  }
})


const canAddRegisters=computed(() =>{
  return selectedTree.value.length >0
})

const success=ref(false)

const submitData= async() =>{

  const {valid }=await form.value.validate()
  if(!valid) return
  
  const submittedIds=store.rows.map(r => r.register_id)

  store.registers=store.registers.filter(r => !submittedIds.includes(r.id))

  store.stores=store.stores.filter(s =>
    store.registers.some(r => r.store_id===s.id)
  )

  store.rows = []
  success.value=true
}

const requiredRule =[ v => !!v || 'Field is required' ]


</script>



<style scoped>

.camera{
  display:flex;
  flex-direction:column;       
  padding:14px 0;
}

.submitt{
  position:fixed;
  bottom:0;
  left:0;
  width:100%;
  display:flex;
  justify-content:center;
  padding:10px;
  z-index:5;
}


</style>
