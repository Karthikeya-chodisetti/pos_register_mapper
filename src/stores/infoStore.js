import { defineStore } from 'pinia'

export const useStore=defineStore('info', {
  state: () => ({
    stores: [
      { id:1, name:'Bengaluru' },
      { id:2, name:'Main Outlet' },
      { id:3, name:'Madhapur' },
    ],

    registers: [
      { id:1, name:'Rakshit-Register', store_id:1 },
      { id:2, name:'Banglore-Register 2', store_id:1 },
      { id:3, name:'Main Register', store_id:1 },
      { id:4, name:'Banglore-Register 3', store_id:1 },
      { id:5, name:'Main Outlet-Register 6', store_id:2 },
      { id:6, name:'Main Outlet-Register 7', store_id:2 },
      { id:7, name:'POS- Register 1', store_id:2 },
      { id:8, name:'Main Outlet-Register 5', store_id:2 },
      { id:9, name:'Main Register', store_id:2 },
      { id:10, name:'Rana', store_id:3 },
    ],

    sites: [
      { id:1, name:'SCIM' },
      { id:2, name:'Test Bh Site' },
      { id:3, name:'loca4yjdyb356b456b465b65v 65 65vtion - testHyphenSpace' },
    ],

    cameras: [
      { id:1, name:'Eagle Eye Networks', site_id:1 },
      { id:2, name:'gggg', site_id:1 },
      { id:3, name:'qwerty', site_id:1 },
      { id:4, name:'test 1', site_id:1 },
      { id:5, name:'117 Test camera(Server ROOM)', site_id:2 },
      { id:6, name:'Mobotix', site_id:3 },
      
    ],
    rows:[],
  }),

  actions: {
    generateRows(){
        const first=this.registers[0]

        this.rows= first ? [{
            id:first.id,
            store_id:first.store_id,
            register_id:first.id,
            site_id:null,
            camera_id:null,
        }] : [] 
    }
  }
})
