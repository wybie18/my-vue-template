<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { computed } from 'vue'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { ChevronUp, LayoutDashboard, LogOut, ClipboardList, Settings } from '@lucide/vue'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu'

import {
  Sidebar,
  SidebarFooter,
  SidebarRail,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  useSidebar,
} from '@/components/ui/sidebar'
import AppTitle from './AppTitle.vue'

const { state } = useSidebar()
const route = useRoute()
const router = useRouter()

// Centralized Menu Configuration
const MENU_GROUPS = [
  {
    label: 'General',
    items: [{ title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard }],
  },
  {
    label: 'Management',
    items: [{ title: 'Todos', url: '/todos', icon: ClipboardList }],
  },
]

async function handleLogout() {
  // await authStore.logout()
  router.push('/login')
}
</script>

<template>
  <Sidebar side="left" collapsible="icon" variant="inset">
    <SidebarHeader>
      <AppTitle />
    </SidebarHeader>

    <SidebarContent>
      <SidebarGroup v-for="group in MENU_GROUPS" :key="group.label">
        <SidebarGroupLabel v-if="state === 'expanded'">{{ group.label }}</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="item in group.items" :key="item.title">
              <SidebarMenuButton
                :isActive="route.path.startsWith(item.url)"
                :tooltip="item.title"
                as-child
              >
                <RouterLink :to="item.url" class="flex gap-2 w-full">
                  <component v-if="item.icon" :is="item.icon" class="size-4" />
                  <span>{{ item.title }}</span>
                </RouterLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>

    <SidebarFooter class="shrink-0 border-t bg-sidebar">
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger as-child>
              <SidebarMenuButton
                size="lg"
                class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground cursor-pointer"
              >
                <Avatar class="h-8 w-8 rounded-lg">
                  <AvatarFallback class="rounded-lg">JA</AvatarFallback>
                </Avatar>

                <div class="grid flex-1 text-left text-sm leading-tight">
                  <span class="truncate font-semibold">John Doe</span>
                  <span class="truncate text-xs">john.doe@example.com</span>
                </div>
                <ChevronUp class="ml-auto size-4" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              side="top"
              align="end"
              class="w-[--reka-popper-anchor-width] min-w-56 rounded-lg"
            >
              <DropdownMenuLabel class="p-0 font-normal">
                <div class="flex items-center gap-2 px-1 py-1.5 text-start text-sm">
                  <Avatar class="h-8 w-8 rounded-lg">
                    <AvatarFallback class="rounded-lg">JA</AvatarFallback>
                  </Avatar>
                  <div class="grid flex-1 text-start text-sm leading-tight">
                    <p class="truncate font-semibold">John Doe</p>
                    <p class="truncate text-xs">john.doe@example.com</p>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem as-child class="cursor-pointer">
                <RouterLink to="/settings" class="flex w-full items-center">
                  <Settings class="mr-2 size-4" />
                  <span>Settings</span>
                </RouterLink>
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem class="text-red-600 cursor-pointer" @click="handleLogout">
                <LogOut class="mr-2 size-4" />
                <span>Sign out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>

    <SidebarRail />
  </Sidebar>
</template>
