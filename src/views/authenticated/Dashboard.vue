<script setup lang="ts">
import Main from '@/components/layouts/Main.vue'
import Header from '@/components/ui/custom/Header.vue'
import ThemeSwitcher from '@/components/ui/custom/ThemeSwitcher.vue'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Users2 } from '@lucide/vue'
</script>

<template>
  <Header :fixed="true">
    <div class="ml-auto flex items-center gap-2">
      <ThemeSwitcher />
    </div>
  </Header>

  <Main class="flex flex-1 flex-col gap-6">
    <!-- Page heading -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p class="text-muted-foreground text-sm">Overview of your payroll system.</p>
      </div>
    </div>

    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
          <!-- <CardTitle class="text-sm font-medium">Sample Title</CardTitle> -->
          <Skeleton class="h-4 w-24" />
          <!-- <Users2 class="h-4 w-4 text-muted-foreground" /> -->
          <Skeleton class="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <!-- <Skeleton v-if="isLoading" class="h-8 w-24" /> -->
          <!-- <div v-else class="text-2xl font-bold">
            1,234
          </div> -->
          <Skeleton class="h-8 w-32" />
          <!-- <p class="text-muted-foreground text-xs mt-1">Sample Description</p> -->
          <Skeleton class="text-muted-foreground h-4 w-36 mt-1" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
          <!-- <CardTitle class="text-sm font-medium">Sample Title</CardTitle> -->
          <Skeleton class="h-4 w-24" />
          <!-- <Users2 class="h-4 w-4 text-muted-foreground" /> -->
          <Skeleton class="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <!-- <Skeleton v-if="isLoading" class="h-8 w-24" /> -->
          <!-- <div v-else class="text-2xl font-bold">
            1,234
          </div> -->
          <Skeleton class="h-8 w-32" />
          <!-- <p class="text-muted-foreground text-xs mt-1">Sample Description</p> -->
          <Skeleton class="text-muted-foreground h-4 w-36 mt-1" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
          <!-- <CardTitle class="text-sm font-medium">Sample Title</CardTitle> -->
          <Skeleton class="h-4 w-24" />
          <!-- <Users2 class="h-4 w-4 text-muted-foreground" /> -->
          <Skeleton class="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <!-- <Skeleton v-if="isLoading" class="h-8 w-24" /> -->
          <!-- <div v-else class="text-2xl font-bold">
            1,234
          </div> -->
          <Skeleton class="h-8 w-32" />
          <!-- <p class="text-muted-foreground text-xs mt-1">Sample Description</p> -->
          <Skeleton class="text-muted-foreground h-4 w-36 mt-1" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
          <!-- <CardTitle class="text-sm font-medium">Sample Title</CardTitle> -->
          <Skeleton class="h-4 w-24" />
          <!-- <Users2 class="h-4 w-4 text-muted-foreground" /> -->
          <Skeleton class="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <!-- <Skeleton v-if="isLoading" class="h-8 w-24" /> -->
          <!-- <div v-else class="text-2xl font-bold">
            1,234
          </div> -->
          <Skeleton class="h-8 w-32" />
          <!-- <p class="text-muted-foreground text-xs mt-1">Sample Description</p> -->
          <Skeleton class="text-muted-foreground h-4 w-36 mt-1" />
        </CardContent>
      </Card>
    </div>
  </Main>
</template>
