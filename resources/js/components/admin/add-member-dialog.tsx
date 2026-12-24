import { router } from '@inertiajs/react';
import { useState } from 'react';
import type { Plan } from './data';
import { styles } from './data';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

export default function AddMemberDialog({
    open,
    onOpenChange,
    plans,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    plans: Plan[];
}) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [plan, setPlan] = useState<string>('');
    const [status, setStatus] = useState<'active' | 'trial' | 'expired'>(
        'active',
    );
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [processing, setProcessing] = useState(false);

    const statuses: { value: 'active' | 'trial' | 'expired'; label: string }[] =
        [
            { value: 'active', label: 'Active' },
            { value: 'trial', label: 'Trial' },
            { value: 'expired', label: 'Expired' },
        ];

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setErrors({});
        setProcessing(true);

        try {
            await router.post('/admin/members', {
                name,
                email,
                plan,
                status,
            });
            onOpenChange(false);
            setName('');
            setEmail('');
            setPlan('');
            setStatus('active');
        } catch (error: any) {
            if (error?.response?.data?.errors) {
                setErrors(error.response.data.errors);
            }
        } finally {
            setProcessing(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogTitle>Add Member</DialogTitle>
                <DialogDescription>
                    Enrol a new member and set up their subscription.
                </DialogDescription>

                <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Full name</Label>
                        <Input
                            id="name"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            placeholder="e.g. Jane Doe"
                            required
                            autoComplete="name"
                            disabled={processing}
                        />
                        <InputError message={errors.name} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="email">Email address</Label>
                        <Input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="jane@example.com"
                            required
                            autoComplete="email"
                            disabled={processing}
                        />
                        <InputError message={errors.email} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="plan">Plan</Label>
                        <Select
                            id="plan"
                            value={plan}
                            onValueChange={(value) => setPlan(value as string)}
                            disabled={processing}
                            required
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select a plan" />
                            </SelectTrigger>
                            <SelectContent>
                                {plans.map((planItem) => (
                                    <SelectItem
                                        key={planItem.slug}
                                        value={planItem.slug}
                                    >
                                        {planItem.name} — {planItem.currency} ${planItem.price}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <InputError message={errors.plan} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="status">Status</Label>
                        <Select
                            id="status"
                            value={status}
                            onValueChange={(value) =>
                                setStatus(value as 'active' | 'trial' | 'expired')
                            }
                            disabled={processing}
                            required
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select a status" />
                            </SelectTrigger>
                            <SelectContent>
                                {statuses.map((s) => (
                                    <SelectItem key={s.value} value={s.value}>
                                        {s.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <InputError message={errors.status} />
                    </div>

                    <DialogFooter className="gap-2">
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => onOpenChange(false)}
                            disabled={processing}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={processing}
                            className={styles.primaryButton}
                        >
                            Add Member
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
