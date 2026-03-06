import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useDeleteMasterApplication } from '@/hooks/use-master-application';
import { MasterApplication } from '@/types/master-application.types';

interface DeleteApplicationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  application: MasterApplication | null;
  onSuccess: () => void;
}

export function DeleteApplicationDialog({ open, onOpenChange, application, onSuccess }: DeleteApplicationDialogProps) {
  const deleteMutation = useDeleteMasterApplication();

  const handleConfirm = async () => {
    if (!application) return;
    try {
      await deleteMutation.mutateAsync(application.id);
      onOpenChange(false);
      onSuccess();
    } catch (error) {
      console.error('Failed to delete application:', error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Application</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this application? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        {application && (
          <div className="py-4">
            <p className="text-sm">
              <span className="font-medium">Application:</span> {application.application}
            </p>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium">Link:</span> {application.linkApp}
            </p>
          </div>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={handleConfirm}
            disabled={deleteMutation.isPending}
          >
            {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
