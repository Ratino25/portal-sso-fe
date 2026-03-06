import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useDeleteMasterCompany } from '@/hooks/use-master-company';
import { MasterCompany } from '@/types/master-company.types';

interface DeleteCompanyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  company: MasterCompany | null;
  onSuccess: () => void;
}

export function DeleteCompanyDialog({ open, onOpenChange, company, onSuccess }: DeleteCompanyDialogProps) {
  const deleteMutation = useDeleteMasterCompany();

  const handleConfirm = async () => {
    if (!company) return;
    try {
      await deleteMutation.mutateAsync(company.id);
      onOpenChange(false);
      onSuccess();
    } catch (error) {
      console.error('Failed to delete company:', error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Company</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this company? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        {company && (
          <div className="py-4">
            <p className="text-sm">
              <span className="font-medium">Company:</span> {company.company}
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
