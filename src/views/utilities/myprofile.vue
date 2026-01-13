
<script setup>
import { ProductService } from '@/service/ProductService';
import { PhotoService } from '@/service/PhotoService';
import { ref, onMounted } from 'vue';

const products = ref([]);
const images = ref([]);
const galleriaResponsiveOptions = ref([
    {
        breakpoint: '1024px',
        numVisible: 5
    },
    {
        breakpoint: '960px',
        numVisible: 4
    },
    {
        breakpoint: '768px',
        numVisible: 3
    },
    {
        breakpoint: '560px',
        numVisible: 1
    }
]);
const carouselResponsiveOptions = ref([
    {
        breakpoint: '1024px',
        numVisible: 3,
        numScroll: 3
    },
    {
        breakpoint: '768px',
        numVisible: 2,
        numScroll: 2
    },
    {
        breakpoint: '560px',
        numVisible: 1,
        numScroll: 1
    }
]);

const productService = new ProductService();
const photoService = new PhotoService();

onMounted(() => {
    productService.getProductsSmall().then((data) => (products.value = data));
    photoService.getImages().then((data) => (images.value = data));
});

const getSeverity = (status) => {
    switch (status) {
        case 'INSTOCK':
            return 'success';

        case 'LOWSTOCK':
            return 'warning';

        case 'OUTOFSTOCK':
            return 'danger';

        default:
            return null;
    }
};
</script>

<template>
    <div class="grid p-fluid">
       

       

        <div class="col-12">
            <div class="card">
                <h5> <del>AMT </del> LHM batch 239</h5>
                <Galleria :value="images" :responsiveOptions="galleriaResponsiveOptions" :numVisible="7"
                    :circular="true"     :showThumbnails="false" :showIndicators="true" containerStyle="max-width: 800px; margin: auto">
                    <template #item="slotProps">
                       
                        <img v-if="slotProps.item.title != 'Title 16'" :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt"
                            style="width: 100%;  display: block" />
                            <video v-if="slotProps.item.title == 'Title 16'"
    key="https://firebasestorage.googleapis.com/v0/b/ethairbus.appspot.com/o/amt%20batch%20239.mp4?alt=media&token=0f5b7660-08a5-4951-8044-a126a57cbb7c"
    width="100%"
    controls
  >
    <source
      src="https://firebasestorage.googleapis.com/v0/b/ethairbus.appspot.com/o/amt%20batch%20239.mp4?alt=media&token=0f5b7660-08a5-4951-8044-a126a57cbb7c"
      type="video/mp4"
    >
  </video>
                    </template>
                   
                </Galleria>
             
            </div>
           
        </div>
    </div>
</template>
