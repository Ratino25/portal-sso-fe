import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useUpdateMasterCompany } from '@/hooks/use-master-company';
import { MasterCompany } from '@/types/master-company.types';

interface EditCompanyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  company: MasterCompany | null;
  onSuccess: () => void;
}

export function EditCompanyDialog({ open, onOpenChange, company, onSuccess }: EditCompanyDialogProps) {
  const [companyName, setCompanyName] = useState('');

  const updateMutation = useUpdateMasterCompany();

  useEffect(() => {
    if (company) {
      setCompanyName(company.company);
    }
  }, [company]);

  const resetForm = () => {
    setCompanyName('');
  };

  const handleSubmit = async () => {
    if (!company) return;
    try {
      await updateMutation.mutateAsync({
        id: company.id,
        data: { company: companyName },
      });
      onOpenChange(false);
      resetForm();
      onSuccess();
    } catch (error) {
      console.error('Failed to update company:', error);
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      resetForm();
    }
    onOpenChange(open);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Company</DialogTitle>
          <DialogDescription>
            Update company information
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="edit-company">Company Name</Label>
            <Input
              id="edit-company"
              placeholder="Enter company name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => handleOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!companyName || updateMutation.isPending}
          >
            {updateMutation.isPending ? 'Updating...' : 'Update'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
