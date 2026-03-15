<template>
  <div class="dashboard">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-icon product-icon">
            <el-icon :size="40"><Box /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.productCount }}</div>
            <div class="stat-label">产品总数</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-icon supplier-icon">
            <el-icon :size="40"><OfficeBuilding /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.supplierCount }}</div>
            <div class="stat-label">供应商数量</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-icon customer-icon">
            <el-icon :size="40"><User /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.customerCount }}</div>
            <div class="stat-label">客户数量</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-icon order-icon">
            <el-icon :size="40"><ShoppingCart /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats.orderCount }}</div>
            <div class="stat-label">订单总数</div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <el-row :gutter="20" style="margin-top: 20px;">
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>最近采购订单</span>
          </template>
          <el-table :data="recentPurchases" style="width: 100%">
            <el-table-column prop="orderNo" label="订单号" />
            <el-table-column prop="totalAmount" label="金额">
              <template #default="{ row }">
                ¥{{ row.totalAmount }}
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态">
              <template #default="{ row }">
                <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>最近销售订单</span>
          </template>
          <el-table :data="recentSales" style="width: 100%">
            <el-table-column prop="orderNo" label="订单号" />
            <el-table-column prop="totalAmount" label="金额">
              <template #default="{ row }">
                ¥{{ row.totalAmount }}
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态">
              <template #default="{ row }">
                <el-tag :type="getStatusType(row.status)">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { productApi, supplierApi, customerApi, purchaseApi, salesApi } from '../api'

const stats = ref({
  productCount: 0,
  supplierCount: 0,
  customerCount: 0,
  orderCount: 0
})

const recentPurchases = ref([])
const recentSales = ref([])

const getStatusType = (status) => {
  const types = {
    'PENDING': 'warning',
    'RECEIVED': 'success',
    'SHIPPED': 'success',
    'RETURNED': 'danger'
  }
  return types[status] || 'info'
}

const loadData = async () => {
  try {
    const [productRes, supplierRes, customerRes, purchaseRes, salesRes] = await Promise.all([
      productApi.list({ pageNum: 1, pageSize: 1 }),
      supplierApi.list({ pageNum: 1, pageSize: 1 }),
      customerApi.list({ pageNum: 1, pageSize: 1 }),
      purchaseApi.list({ pageNum: 1, pageSize: 5 }),
      salesApi.list({ pageNum: 1, pageSize: 5 })
    ])
    
    stats.value = {
      productCount: productRes.data.total || 0,
      supplierCount: supplierRes.data.total || 0,
      customerCount: customerRes.data.total || 0,
      orderCount: (purchaseRes.data.total || 0) + (salesRes.data.total || 0)
    }
    
    recentPurchases.value = purchaseRes.data.records || []
    recentSales.value = salesRes.data.records || []
  } catch (error) {
    console.error('加载数据失败:', error)
  }
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.dashboard {
  padding: 20px;
}

.stat-card {
  display: flex;
  align-items: center;
  padding: 20px;
}

.stat-icon {
  width: 80px;
  height: 80px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  margin-right: 20px;
}

.product-icon {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.supplier-icon {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.customer-icon {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.order-icon {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 32px;
  font-weight: bold;
  color: #333;
}

.stat-label {
  font-size: 14px;
  color: #999;
  margin-top: 5px;
}
</style>
