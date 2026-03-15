<template>
  <div class="purchase-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>采购订单</span>
          <el-button type="primary" @click="handleAdd">
            <el-icon><Plus /></el-icon>新建采购订单
          </el-button>
        </div>
      </el-form>
      
      <el-table :data="tableData" border style="width: 100%">
        <el-table-column prop="orderNo" label="订单号" width="180" />
        <el-table-column prop="supplierId" label="供应商ID" width="100" />
        <el-table-column prop="orderDate" label="订单日期" width="160">
          <template #default="{ row }">
            {{ row.orderDate ? row.orderDate.slice(0, 10) : '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="totalAmount" label="总金额" width="120">
          <template #default="{ row }">
            ¥{{ row.totalAmount }}
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="remark" label="备注" />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button v-if="row.status === 'PENDING'" type="success" link @click="handleReceive(row)">确认入库</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <el-pagination
        v-model:current-page="pageNum"
        v-model:page-size="pageSize"
        :total="total"
        :page-sizes="[10, 20, 50]"
        layout="total, sizes, prev, pager, next"
        @size-change="loadData"
        @current-change="loadData"
        style="margin-top: 20px; justify-content: flex-end;"
      />
    </el-card>
    
    <el-dialog v-model="dialogVisible" title="新建采购订单" width="700px">
      <el-form :model="orderForm" ref="formRef" label-width="100px">
        <el-form-item label="供应商">
          <el-select v-model="orderForm.supplierId" placeholder="请选择供应商">
            <el-option v-for="s in suppliers" :key="s.id" :label="s.name" :value="s.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="orderForm.remark" type="textarea" />
        </el-form-item>
        <el-divider>订单明细</el-divider>
        <el-button type="primary" link @click="addItem" style="margin-bottom: 10px;">
          <el-icon><Plus /></el-icon>添加产品
        </el-button>
        <el-table :data="orderForm.items" border>
          <el-table-column label="产品">
            <template #default="{ row, $index }">
              <el-select v-model="row.productId" placeholder="选择产品" @change="onProductChange($index)">
                <el-option v-for="p in products" :key="p.id" :label="p.name" :value="p.id" />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="单价" width="120">
            <template #default="{ row }">
              <el-input-number v-model="row.price" :min="0" :precision="2" size="small" @change="calcAmount($index)" />
            </template>
          </el-table-column>
          <el-table-column label="数量" width="120">
            <template #default="{ row }">
              <el-input-number v-model="row.quantity" :min="1" size="small" @change="calcAmount($index)" />
            </template>
          </el-table-column>
          <el-table-column label="金额" width="120">
            <template #default="{ row }">
              ¥{{ (row.price * row.quantity).toFixed(2) }}
            </template>
          </el-table-column>
          <el-table-column label="操作" width="60">
            <template #default="{ $index }">
              <el-button type="danger" link @click="removeItem($index)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { purchaseApi, supplierApi, productApi } from '../api'

const tableData = ref([])
const pageNum = ref(1)
const pageSize = ref(10)
const total = ref(0)

const dialogVisible = ref(false)
const suppliers = ref([])
const products = ref([])
const formRef = ref()
const orderForm = ref({
  supplierId: null,
  remark: '',
  items: [{ productId: null, price: 0, quantity: 1 }]
})

const getStatusType = (status) => {
  const types = { 'PENDING': 'warning', 'RECEIVED': 'success', 'RETURNED': 'danger' }
  return types[status] || 'info'
}

const loadData = async () => {
  try {
    const res = await purchaseApi.list({ pageNum: pageNum.value, pageSize: pageSize.value })
    tableData.value = res.data.records || []
    total.value = res.data.total || 0
  } catch (error) {
    ElMessage.error('加载失败')
  }
}

const loadOptions = async () => {
  const [sRes, pRes] = await Promise.all([
    supplierApi.list({ pageNum: 1, pageSize: 100 }),
    productApi.list({ pageNum: 1, pageSize: 100 })
  ])
  suppliers.value = sRes.data.records || []
  products.value = pRes.data.records || []
}

const handleAdd = async () => {
  await loadOptions()
  orderForm.value = { supplierId: null, remark: '', items: [{ productId: null, price: 0, quantity: 1 }] }
  dialogVisible.value = true
}

const addItem = () => { orderForm.value.items.push({ productId: null, price: 0, quantity: 1 }) }
const removeItem = (index) => { orderForm.value.items.splice(index, 1) }

const onProductChange = (index) => {
  const product = products.value.find(p => p.id === orderForm.value.items[index].productId)
  if (product) orderForm.value.items[index].price = product.price
  calcAmount(index)
}

const calcAmount = (index) => { /* 计算在模板中完成 */ }

const handleSubmit = async () => {
  try {
    if (!orderForm.value.supplierId) return ElMessage.warning('请选择供应商')
    if (!orderForm.value.items.some(i => i.productId)) return ElMessage.warning('请添加产品')
    
    const data = {
      order: { supplierId: orderForm.value.supplierId, remark: orderForm.value.remark },
      items: orderForm.value.items.filter(i => i.productId).map(i => ({
        productId: i.productId,
        price: i.price,
        quantity: i.quantity
      }))
    }
    await purchaseApi.create(data)
    ElMessage.success('创建成功')
    dialogVisible.value = false
    loadData()
  } catch (e) { ElMessage.error('创建失败') }
}

const handleReceive = async (row) => {
  try {
    await purchaseApi.receive(row.id)
    ElMessage.success('入库成功')
    loadData()
  } catch (e) { ElMessage.error('操作失败') }
}

onMounted(() => loadData())
</script>

<style scoped>
.card-header { display: flex; justify-content: space-between; align-items: center; }
</style>
