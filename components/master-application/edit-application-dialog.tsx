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
import { useUpdateMasterApplication } from '@/hooks/use-master-application';
import { MasterApplication } from '@/types/master-application.types';

interface EditApplicationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  application: MasterApplication | null;
  onSuccess: () => void;
}

export function EditApplicationDialog({ open, onOpenChange, application, onSuccess }: EditApplicationDialogProps) {
  const [formData, setFormData] = useState({
    application: '',
    linkApp: '',
  });

  const updateMutation = useUpdateMasterApplication();

  useEffect(() => {
    if (application) {
      setFormData({
        application: application.application,
        linkApp: application.linkApp,
      });
    }
  }, [application]);

  const resetForm = () => {
    setFormData({ application: '', linkApp: '' });
  };

  const handleSubmit = async () => {
    if (!application) return;
    try {
      await updateMutation.mutateAsync({
        id: application.id,
        data: formData,
      });
      onOpenChange(false);
      resetForm();
      onSuccess();
    } catch (error) {
      console.error('Failed to update application:', error);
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
          <DialogTitle>Edit Application</DialogTitle>
          <DialogDescription>
            Update application information
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="edit-application">Application Name</Label>
            <Input
              id="edit-application"
              placeholder="Enter application name"
              value={formData.application}
              onChange={(e) => setFormData({ ...formData, application: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-linkApp">Application Link</Label>
            <Input
              id="edit-linkApp"
              placeholder="example.pelindo.co.id"
              value={formData.linkApp}
              onChange={(e) => setFormData({ ...formData, linkApp: e.target.value })}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => handleOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!formData.application || !formData.linkApp || updateMutation.isPending}
          >
            {updateMutation.isPending ? 'Updating...' : 'Update'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
