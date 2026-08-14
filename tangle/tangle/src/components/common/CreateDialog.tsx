"use client";

import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useUiStore } from "@/lib/stores/uiStore";

export function CreateDialog() {
  const open = useUiStore((s) => s.createDialogOpen);
  const setOpen = useUiStore((s) => s.setCreateDialogOpen);
  const router = useRouter();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogTitle>¿Qué querés crear?</DialogTitle>
        <div className="mt-4 flex flex-col gap-3">
          <Button
            variant="primary"
            onClick={() => {
              setOpen(false);
              router.push("/create/group");
            }}
          >
            Crear grupo
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              setOpen(false);
              router.push("/create/event");
            }}
          >
            Crear evento
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
